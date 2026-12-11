(() => {
  const $ = id => document.getElementById(id);
  const cfgOK = window.RJ_SUPABASE_URL?.startsWith('https://') && window.RJ_SUPABASE_PUBLISHABLE_KEY && !window.RJ_SUPABASE_URL.includes('YOUR_') && !window.RJ_SUPABASE_PUBLISHABLE_KEY.includes('YOUR_');
  const loginPanel=$('login-panel'), dashboard=$('dashboard');
  if(!cfgOK || !window.supabase){$('login-message').textContent='Configuration Supabase manquante. Complète supabase-config.js puis recharge cette page.';return;}
  const db=window.supabase.createClient(window.RJ_SUPABASE_URL,window.RJ_SUPABASE_PUBLISHABLE_KEY);
  const say=(msg)=>$('app-message').textContent=msg;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function refresh(){
    const [{data:media,error:me},{data:races,error:re},{data:stats,error:se}]=await Promise.all([db.from('rj_media').select('*').order('created_at',{ascending:false}),db.from('rj_races').select('*').order('race_date',{ascending:false}),db.from('rj_profile').select('*').eq('id',1).maybeSingle()]);
    if(me||re||se){say((me||re||se).message);return;}
    $('media-items').innerHTML=(media||[]).map(x=>`<div class="item"><div><b>${esc(x.title)}</b><small>${esc(x.media_type)} · ${esc(x.description||'')}</small></div><button class="danger" data-del-media="${esc(x.id)}" data-path="${esc(x.storage_path)}">Supprimer</button></div>`).join('')||'<p>Aucune publication.</p>';
    $('race-items').innerHTML=(races||[]).map(x=>`<div class="item"><div><b>${esc(x.name)} — ${esc(x.distance_km)} km</b><small>${esc(x.location)} · ${esc(x.race_time)} · ${esc(x.race_date)}</small></div><button class="danger" data-del-race="${esc(x.id)}">Supprimer</button></div>`).join('')||'<p>Aucune course.</p>';
    if(stats){$('stat-distance').value=stats.total_distance||'';$('stat-races').value=stats.race_count||'';$('stat-best10k').value=stats.best_10k||'';$('stat-pace').value=stats.best_pace||'';}
  }
  async function showSession(){const {data:{session}}=await db.auth.getSession();loginPanel.hidden=!!session;dashboard.hidden=!session;if(session)refresh();}
  $('login-form').addEventListener('submit',async e=>{e.preventDefault();$('login-message').textContent='Connexion…';const {error}=await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});$('login-message').textContent=error?error.message:'';if(!error)showSession();});
  $('logout').addEventListener('click',async()=>{await db.auth.signOut();showSession();});
  $('media-form').addEventListener('submit',async e=>{e.preventDefault();say('Téléversement…');const file=$('media-file').files[0];if(!file)return;if(file.size>50*1024*1024){say('Fichier trop volumineux (maximum conseillé : 50 Mo).');return;}const safe=file.name.toLowerCase().replace(/[^a-z0-9._-]/g,'-');const path=`${Date.now()}-${safe}`;const {error:upErr}=await db.storage.from('runner-media').upload(path,file,{upsert:false,contentType:file.type});if(upErr){say(upErr.message);return;}const {data:{publicUrl}}=db.storage.from('runner-media').getPublicUrl(path);const {error}=await db.from('rj_media').insert({title:$('media-title').value,description:$('media-description').value,media_type:$('media-type').value,storage_path:path,public_url:publicUrl});if(error){await db.storage.from('runner-media').remove([path]);say(error.message);return;}e.target.reset();say('Publication ajoutée.');refresh();});
  $('race-form').addEventListener('submit',async e=>{e.preventDefault();const {error}=await db.from('rj_races').insert({name:$('race-name').value,location:$('race-location').value,distance_km:Number($('race-distance').value),race_time:$('race-time').value,race_date:$('race-date').value||null});say(error?error.message:'Course ajoutée.');if(!error){e.target.reset();refresh();}});
  $('stats-form').addEventListener('submit',async e=>{e.preventDefault();const row={id:1,total_distance:$('stat-distance').value,race_count:$('stat-races').value,best_10k:$('stat-best10k').value,best_pace:$('stat-pace').value};const {error}=await db.from('rj_profile').upsert(row);say(error?error.message:'Statistiques enregistrées.');});
  document.addEventListener('click',async e=>{const m=e.target.closest('[data-del-media]');const r=e.target.closest('[data-del-race]');if(m&&confirm('Supprimer cette publication ?')){const {error}=await db.from('rj_media').delete().eq('id',m.dataset.delMedia);if(!error)await db.storage.from('runner-media').remove([m.dataset.path]);say(error?.message||'Publication supprimée.');refresh();}if(r&&confirm('Supprimer cette course ?')){const {error}=await db.from('rj_races').delete().eq('id',r.dataset.delRace);say(error?.message||'Course supprimée.');refresh();}});
  db.auth.onAuthStateChange(()=>showSession());showSession();
})();
