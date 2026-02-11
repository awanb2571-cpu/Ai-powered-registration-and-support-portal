
import { createClient } from '@supabase/supabase-js';

// Configuration updated with the specific credentials provided by the user.
// URL: https://yyylpqtpetoauddsjyoo.supabase.co
// Anon Key: The standard JWT-based anon key for client-side operations.
const SUPABASE_URL = 'https://yyylpqtpetoauddsjyoo.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl5eWxwcXRwZXRvYXVkZHNqeW9vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3MzgwMTUsImV4cCI6MjA4NjMxNDAxNX0.Mfef1mTn1VLNl5ytJ-fG9KUsZ9iCLZFJJu8Ld4OqLSA';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
