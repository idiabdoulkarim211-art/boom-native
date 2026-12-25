import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SUPABASE_URL = "https://ntkvdegdmxppicdylmik.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50a3ZkZWdkbXhwcGljZHlsbWlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyODU5NzgsImV4cCI6MjExMTg2MTk3OH0.OdDVYXQPbVqDarnB0cB-ih8v4V1RzrfYkX_UUaD6tGU";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
