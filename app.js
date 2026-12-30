import { supabase } from './supabaseClient.js';

const main = document.querySelector('main');
const textarea = main.querySelector('textarea');
const button = main.querySelector('button');

const status = document.createElement('p');
button.after(status);

async function start() {
  const { data } = await supabase.auth.getSession();

  if (!data.session) {
    const { error } = await supabase.auth.signInAnonymously();
    if (error) {
      status.textContent = '接続エラー：' + error.message;
      return false;
    }
  }
  return true;
}

button.addEventListener('click', async () => {
  const body = textarea.value.trim();

  if (!body || body.length > 3000) {
    status.textContent = '1〜3000文字で入力してね。';
    return;
  }

  if (!confirm('この内容で手紙を送りますか？')) return;

  button.disabled = true;
  status.textContent = '送信中…';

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
    status.textContent = '送信できませんでした。もう一度試してね。';
  } finally {
    button.disabled = false;
  }
});
