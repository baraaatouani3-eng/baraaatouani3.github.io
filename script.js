// Configuration des réseaux sociaux et affichage des contenus publics RUNNER JOURNEY.
const runnerJourney = {
  socials: {
    instagram: 'https://www.instagram.com/baraa_atouani/',
    youtube: '',
    strava: 'https://strava.app.link/ulKyyazFL8b'
  }
};
const yearEl=document.getElementById('year'); if(yearEl) yearEl.textContent=new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));}
document.querySelectorAll('[data-social]').forEach(link=>{const url=runnerJourney.socials[link.dataset.social];if(url){link.href=url;link.target='_blank';link.rel='noopener noreferrer';}else link.hidden=true;});
(async()=>{try{if(!window.RJ_SUPABASE_URL||window.RJ_SUPABASE_URL.includes('YOUR_')||!window.RJ_SUPABASE_PUBLISHABLE_KEY||!window.supabase)return;const db=window.supabase.createClient(window.RJ_SUPABASE_URL,window.RJ_SUPABASE_PUBLISHABLE_KEY);
const [{data:stats},{data:media},{data:races}]=await Promise.all([db.from('rj_profile').select('*').eq('id',1).maybeSingle(),db.from('rj_media').select('*').order('created_at',{ascending:false}),db.from('rj_races').select('*').order('race_date',{ascending:false})]);
if(stats){const vals={distance:stats.total_distance,races:stats.race_count,best10k:stats.best_10k,pace:stats.best_pace};document.querySelectorAll('[data-stat]').forEach(el=>{const v=vals[el.dataset.stat];if(v!==null&&v!==undefined&&v!=='')el.textContent=v;});}
if(Array.isArray(media)){const host=document.getElementById('vlog-list');host.innerHTML=media.map(x=>`<article class="media-card"><a href="${x.public_url}" target="_blank" rel="noopener noreferrer"><div class="media-placeholder" style="background:#111;${x.media_type==='photo'?`background-image:url('${x.public_url}');background-size:cover;background-position:center;`:''}">${x.media_type==='video'?'<span class="play">▶</span>':''}</div></a><h3>${safe(x.title)}</h3><p>${safe(x.description||'')}</p></article>`).join('')||host.innerHTML;}
if(Array.isArray(races)&&races.length){const host=document.getElementById('race-list');host.innerHTML=races.map((x,i)=>`<article class="race-row"><div class="race-number">${String(i+1).padStart(2,'0')}</div><div><h3>${safe(x.name)}</h3><p>${safe(x.location||'')} · ${safe(x.race_date||'')}</p></div><strong>${safe(x.distance_km)} KM</strong><span class="race-time">${safe(x.race_time||'')}</span></article>`).join('');}
}catch(err){console.warn('RUNNER JOURNEY content unavailable:',err);}})();
function safe(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
