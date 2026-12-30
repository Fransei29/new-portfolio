/* Opciones de Sierras. ?fondo=cuerdas usa el marrón (sin nada, el verde). ?portada=foto deja la foto fija (sin nada, el video). */
(()=>{const q=new URLSearchParams(location.search),r=document.documentElement,o={fondo:q.get('fondo')==='cuerdas'&&'cuerdas',portada:q.get('portada')==='foto'&&'foto'};
if(o.fondo){r.dataset.fondo='cuerdas';document.querySelector('meta[name=theme-color]')?.setAttribute('content','#150a07')}
if(o.portada){r.dataset.portada='foto';document.querySelector('link[rel=preload][href*=c4-patio]')?.setAttribute('href','img/patio-banda.webp')}
if(o.fondo||o.portada)addEventListener('DOMContentLoaded',()=>document.querySelectorAll('a[href^="videos.html"],a[href^="4-sierras-video.html"]').forEach(a=>{const u=new URL(a.href);for(const k in o)if(o[k])u.searchParams.set(k,o[k]);a.href=u.pathname.split('/').pop()+u.search+u.hash}))})();
