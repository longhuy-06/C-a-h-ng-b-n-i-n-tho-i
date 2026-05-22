import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://evuyxgsmixzgylsjtfig.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2dXl4Z3NtaXh6Z3lsc2p0ZmlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzODAxNDAsImV4cCI6MjA5NDk1NjE0MH0.Mi3s4T7x7l-IntD5F7Mee7zVvoNCkXAmofoYh7py8UY');
async function test() {
    const { data } = await supabase.from('users').select('*');
    console.log(JSON.stringify(data, null, 2));
}
test();
