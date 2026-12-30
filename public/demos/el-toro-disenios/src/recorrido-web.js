/* Recorrido guiado de la web. Termina invitando al panel. */
(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)].find(e=>e.offsetWidth),cierra=()=>TORO.cerrar(),esp=ms=>new Promise(r=>setTimeout(r,ms));
TOUR.registrar(()=>[
 {pre(){cierra();REC.datos()},t:'Conocé tu web',x:'Así es como te ven quienes quieren escuchar tu música, conocer tus próximas fechas o contratarte para un show.',why:'Recorré la demo paso a paso con el botón «Siguiente».'},
 {arriba:true,el:()=>q('.titulo .accion'),t:'Tu música, en primera plana',x:'Quienes entran encuentran una imagen de la banda en acción, tu próxima fecha y una forma directa de contactarte para contratar un show.'},
 {arriba:true,el:()=>q('.titulo .ci'),t:'Tus shows, siempre a la vista',x:'Esta línea va pasando tus próximas fechas y se actualiza sola cuando cargás un show. Al tocar una, se abre con todos los datos.'},
 {el:()=>q('.tira .ficha'),t:'Tus videos, en un solo lugar',x:'Compartí tus videos y dejá que cada uno se reproduzca directamente en tu web. Todos quedan reunidos en la sección Videos.'},
 {el:()=>q('.disco .creditos'),t:'Tu disco, para escuchar online',x:'Cada tema de Pueblo está disponible para reproducir directamente desde tu web. Quien te visita puede escuchar el disco sin salir de la página.'},
 {pre:cierra,el:()=>q('.fila'),t:'Todas tus próximas fechas',x:'Tu agenda de shows, ordenada cronológicamente y con toda la información: lugar, horario y tipo de entrada.'},
 {el:()=>q('.fila')&&document.querySelector('dialog[open]')||q('.fila'),listo(){TORO.verShow(TORO.shows()[0])},post:cierra,lado:true,t:'Todo para llegar al show',x:'Cada fecha tiene opciones para agregarla al calendario, consultar cómo llegar y compartirla con otras personas.'},
 {el:()=>document.querySelector('dialog[open]'),listo(){TORO.contratar()},post:cierra,t:'Recibí propuestas para tocar',x:'Quienes quieren contratarte completan un formulario con el tipo de evento, la ciudad y la fecha. Tu disponibilidad se muestra en el calendario para evitar solicitudes en días ocupados.',
  async act(v){const d=document.querySelector('dialog[open]');for(let n=0;n<4&&v();n++){const b=q(`[data-d="${REC.pedido.fecha}"]`,d);if(b){await TOUR.toca(b,v);break}q('[data-m="1"]',d)?.click();await esp(320)}
   if(v())await TOUR.teclea(q('[name=ciudad]',d),REC.pedido.ciudad,v);if(v())await TOUR.teclea(q('[name=nombre]',d),REC.pedido.nombre,v);if(v())document.querySelector('#tr-c h4')?.focus({preventScroll:true})}},
 {pre:cierra,t:'Ahora conocé tu panel',x:'Todo lo que acabás de ver se administra desde un mismo lugar: tus fechas, tus videos y las solicitudes para contratarte.',fin:[{t:'Quedarme en la web'},{t:'Seguir en el panel',b1:1,on:()=>TOUR.ir('panel','panel.html'+location.search.replace(/[?&]recorrido=?/,''))}]}
],{antes:()=>REC.antes(),despues(){cierra();REC.despues();scrollTo({top:0,behavior:'instant'})}})})();
