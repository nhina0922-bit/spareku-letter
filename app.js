import { supabase } from './supabaseClient.js';

const status = document.getElementById('status');

async function start() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    status.textContent = '接続エラー';
    return;
  }

  if (!data.session) {
    const { error: loginError } = await supabase.auth.signInAnonymously();
    if (loginError) {
      status.textContent = '匿名ログインに失敗しました';
      return;
    }
  }

  status.textContent = '接続できました！';
}

start();
