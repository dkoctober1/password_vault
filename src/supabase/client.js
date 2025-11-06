import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qfydyafiujylyyqktpzh.supabase.co";
//pggbmoudurybpoobqlyr
const supabaseAnonKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmeWR5YWZpdWp5bHl5cWt0cHpoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NDQ0NTIsImV4cCI6MjA3NTUyMDQ1Mn0.Lf0eC0WOsFBVkO-IgfWJ6thFHAF7qbZqedonfZOI0SE"
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
