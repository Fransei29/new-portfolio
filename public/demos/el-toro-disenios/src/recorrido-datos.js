/* Datos del recorrido: siempre los mismos ejemplos. Al terminar vuelven los que había. */
const REC={id:'rec',antes(){const T=TORO;if(!sessionStorage.getItem('toro:antes'))sessionStorage.setItem('toro:antes',T.copia())},
 despues(){const g=sessionStorage.getItem('toro:antes');if(g){sessionStorage.removeItem('toro:antes');TORO.poner(g)}},
 libre(n){const d=new Date;d.setHours(12,0,0,0);d.setDate(d.getDate()+n);while(d.getDay()!==6||TORO.datos.shows.some(s=>s.fecha===TORO.iso(d))||TORO.datos.pedidos.some(p=>p.fecha===TORO.iso(d)))d.setDate(d.getDate()+1);return TORO.iso(d)},
 datos(con=[]){const T=TORO;T.reiniciar();T.datos.panel2=true;
  this.fecha={fecha:this.libre(15),hora:'22:00',lugar:'Patio criollo de ejemplo',ciudad:'Ciudad de ejemplo',entrada:'Con reserva',nota:'Noche de guitarra y canto.'};
  this.pedido={tipo:'Fiesta privada',fecha:this.libre(45),ciudad:'Localidad de ejemplo',nombre:'Familia de ejemplo',tel:'',mensaje:'Queremos música en vivo para un cumpleaños.'};
  this.tema={tema:'Zamba de arribeño',nombre:'Mesa 4',dedicatoria:'Para la abuela'};
  if(con.includes('fecha'))T.datos.shows.push({...this.fecha,id:'rec-f'});
  if(con.includes('pedido'))T.datos.pedidos.push({...this.pedido,id:'rec-p',estado:'pendiente',creado:Date.now()});
  if(con.includes('tema'))T.datos.temas.push({...this.tema,id:'rec-t',tocado:false,creado:Date.now()});T.guardar()}};
