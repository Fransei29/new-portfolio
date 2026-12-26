/* Sierras en video con otro color de fondo: ?fondo=cuerdas usa el marrón del diseño Cuerdas. Sin nada, el verde. */
if(new URLSearchParams(location.search).get('fondo')==='cuerdas'){
 document.documentElement.dataset.fondo='cuerdas';
 document.querySelector('meta[name=theme-color]')?.setAttribute('content','#150a07');
 addEventListener('DOMContentLoaded',()=>document.querySelectorAll('a[href^="videos.html"],a[href^="4-sierras-video.html"]').forEach(a=>{const u=new URL(a.href);u.searchParams.set('fondo','cuerdas');a.href=u.pathname.split('/').pop()+u.search+u.hash}));
}
