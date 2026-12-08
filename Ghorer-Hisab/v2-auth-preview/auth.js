'use strict';
(async () => {
 const el = id => document.getElementById(id);
 const status = message => { el('status').textContent = message; };
 const guest = el('guest'), profile = el('profile'), login = el('login'), logout = el('logout');
 const retry = el('retry');
 retry.addEventListener('click', () => location.reload());
 function loadScript(src) {
   return new Promise((resolve,reject) => {
     const script = document.createElement('script');
     const timer = setTimeout(() => { script.remove(); reject(new Error('timeout')); }, 12000);
     script.src = src;
     script.onload = () => { clearTimeout(timer); window.supabase?.createClient ? resolve() : reject(new Error('SDK missing')); };
     script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error('SDK load failed')); };
     document.head.appendChild(script);
   });
 }
 status('Authentication library লোড হচ্ছে…');
 for (const src of ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0','https://unpkg.com/@supabase/supabase-js@2.120.0']) {
   if (window.supabase?.createClient) break;
   try { await loadScript(src); } catch {}
 }
 if (!window.supabase?.createClient) {
   status('Authentication library লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।');
   retry.hidden = false; return;
 }
 status('সেশন যাচাই হচ্ছে…');
 let client;
 try { client = window.supabase.createClient('https://nillajebexfcwdoxfcrg.supabase.co', 'sb_publishable_M60W3op6prRF8zPMiIUOTw_d-VLXdxN', {
   auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'ghorer-hisab-v2-auth' }
 }); } catch { status('Authentication চালু করা যায়নি। আবার চেষ্টা করুন।'); retry.hidden = false; return; }
 let generation = 0;
 function clearProfile() { profile.hidden = true; el('name').textContent = ''; el('email').textContent = ''; }
 function showGuest(message) { clearProfile(); guest.hidden = false; login.disabled = false; status(message); }
 async function render(session) {
   const current = ++generation;
   clearProfile(); guest.hidden = true;
   if (!session) { showGuest('Google দিয়ে লগইন করুন।'); return; }
   status('অ্যাকাউন্ট যাচাই হচ্ছে…');
   try {
     const {data,error} = await client.auth.getUser();
     if (current !== generation) return;
     if (error || !data?.user || data.user.id !== session.user?.id) { showGuest('সেশন যাচাই হয়নি। আবার লগইন করুন।'); return; }
     const user = data.user;
     // Display only; never use user_metadata for permissions.
     el('name').textContent = String(user.user_metadata?.full_name || user.user_metadata?.name || 'Google ব্যবহারকারী');
     el('email').textContent = String(user.email || '');
     profile.hidden = false; logout.disabled = false; status('লগইন সফল।');
   } catch { if (current === generation) showGuest('সেশন যাচাই করা যায়নি। আবার চেষ্টা করুন।'); }
 }
 login.addEventListener('click', async () => {
   login.disabled = true; status('Google-এ যাচ্ছি…');
   try {
     const redirectTo = location.origin + location.pathname;
     const {error} = await client.auth.signInWithOAuth({provider:'google',options:{redirectTo,queryParams:{prompt:'select_account'}}});
     if (error) throw error;
   } catch (error) { showGuest('Google লগইন শুরু করা যায়নি। Provider ও Redirect URL সেটিংস পরীক্ষা করুন।'); }
 });
 logout.addEventListener('click', async () => {
   logout.disabled = true; ++generation; clearProfile(); guest.hidden = true; status('লগআউট হচ্ছে…');
   try {
     const {error} = await client.auth.signOut({scope:'local'});
     if (error) throw error;
     showGuest('লগআউট সম্পন্ন।');
   } catch { status('লগআউট নিশ্চিত হয়নি। আবার চেষ্টা করুন।'); logout.disabled = false; profile.hidden = false; }
 });
 // Defer work outside the auth callback to avoid client lock deadlocks.
 client.auth.onAuthStateChange((event,session) => {
   setTimeout(() => { void render(session); },0);
 });
 (async () => {
   try {
     const {data,error} = await client.auth.getSession();
     if (error) { showGuest('সেশন পাওয়া যায়নি। আবার লগইন করুন।'); return; }
     await render(data.session);
   } catch { showGuest('সেশন লোড হয়নি। আবার চেষ্টা করুন।'); }
 })();
})();
