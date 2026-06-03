    // ========== SUPABASE CONFIGURATION ==========
    const SUPABASE_URL = "https://huxqihhauglaoazwdzul.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh1eHFpaGhhdWdsYW9hendkenVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1OTc3NDMsImV4cCI6MjA5NTE3Mzc0M30.SzKcoKUr9WukeyIS-R8P-BjhXrhBLjNKwgVbM4ntP6I";

    const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);