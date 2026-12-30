import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://gvxkhozpstiuqdqdcalp.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_bqdrACeLn-mn7y4tBfmrOg___vqpruz
';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
