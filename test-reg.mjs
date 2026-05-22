import { createClient } from '@supabase/supabase-js';
const supabase = createClient('https://evuyxgsmixzgylsjtfig.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2dXl4Z3NtaXh6Z3lsc2p0ZmlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzODAxNDAsImV4cCI6MjA5NDk1NjE0MH0.Mi3s4T7x7l-IntD5F7Mee7zVvoNCkXAmofoYh7py8UY');
async function test() {
    const email = `test_${Date.now()}@test.com`;
    console.log("Checking email...");
    const res1 = await supabase.from('users').select('id').eq('email', email).maybeSingle();
    console.log("Check res:", res1);
    
    if (!res1.data) {
        console.log("Inserting...");
        const res2 = await supabase.from('users').insert({
            id: `USR-${Date.now()}`,
            name: "test",
            email: email,
            password: "123"
        });
        console.log("Insert res:", res2);
    }
}
test();
