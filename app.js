import { supabase } from './supabaseClient.js';

const main = document.querySelector('main');
const textarea = main.querySelector('textarea');
const button = main.querySelector('button');

let status = document.getElementById('status');

if (!status) {
  status = document.createElement('p');
  button.after(status);
}

async function start() {
  try {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    if (!data.session) {
      const { error: loginError } =
        await supabase.auth.signInAnonymously();

      if (loginError) throw loginError;
    }

    return true;
  } catch (error) {
    status.textContent =
      '接続エラー：' + (error.message || error);
    return false;
  }
}

button.addEventListener('click', async () => {
  const body = textarea.value.trim();

  if (!body || body.length > 3000) {
    status.textContent = '1〜3000文字で入力してね。';
    return;
  }

  if (!confirm('この内容で手紙を送りますか？')) return;

  button.disabled = true;
  status.textContent = '接続中…';

  try {
    if (!await start()) return;

    const pool = location.pathname.endsWith('rider.html')
      ? 'rider'
      : 'exchange';

    const { error } = await supabase.rpc('send_letter', {
      p_pool: pool,
      p_body: body
    });

    if (error) throw error;

    status.textContent = '手紙を送信しました！';
    textarea.value = '';
  } catch (error) {
    status.textContent =
      '送信エラー：' + (error.message || error);
  } finally {
    button.disabled = false;
  }
});
