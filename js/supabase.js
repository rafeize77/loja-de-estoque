const supabaseUrl = "https://zeexfpaqxudkltxupnud.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplZXhmcGFxeHVka2x0eHVwbnVkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3MDA3NTgsImV4cCI6MjA5NzI3Njc1OH0.Ve1vp4FjA-ms3OLJueJan9HYMzpoRztSJNm9Th4dBB4";

const supabaseClient =
window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);