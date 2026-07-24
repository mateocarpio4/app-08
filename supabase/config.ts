import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
export const supabase = createClient(
    'https://auxtjxrvuatipxpbndkr.supabase.co', 
    'sb_publishable_Jujc3Nz1lJC80bdt3WH6RA_Hx6cjzqq')
