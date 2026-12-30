
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://gvxkhozpstiuqdqdcalp.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'ここにPublishable keyを入れる';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
