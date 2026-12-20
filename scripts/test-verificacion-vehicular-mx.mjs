import fs from 'fs';
const s=fs.readFileSync(new URL('../mx/verificacion-vehicular/index.html',import.meta.url),'utf8');
const d=JSON.parse(fs.readFileSync(new URL('../mx/verificacion-vehicular/data.json',import.meta.url),'utf8'));
const pure=s.match(/\/\*PURE\*\/([\s\S]*?)\/\*FINPURE\*\//)[1];
const F=new Function(pure+';return {UMA,TARIFA,IVA,MULTA,ENG,engomado,costo,estado,hnc,r2}')();
let ok=0,n=0;const t=(m,c)=>{n++;if(c)ok++;console.log(c?'OK':'FALLA',n,m)};
const v=id=>d.valores.find(x=>x.id===id);
// Parámetros = data.json verificado
t('UMA 2026 = 117.31 y coincide con data.json',F.UMA===117.31&&v('uma_diaria_2026').valor===117.31&&v('uma_diaria_2026').verificado===true);
t('tarifa 5.625 UMA, multa 20 coinciden con data.json',F.TARIFA===v('cdmx_tarifa_verificacion_uma').valor.umas&&F.MULTA===v('cdmx_multa_extemporanea_uma').valor);
const iso=x=>{const[m,a,b]=x.split('-');return b+'-'+({ene:'01',sep:'09',oct:'10',nov:'11',dic:'12'})[a]+'-'+m};
t('calendario de la página = data.json (placas y ampliación)',v('cdmx_calendario_2s_2026').valor.every(e=>{const g=F.ENG[e.engomado];return !!g&&JSON.stringify(g.p)===JSON.stringify(e.placa)&&g.amp===iso(e.ampliacion_hasta)}));
t('periodos de la página = data.json (texto)',v('cdmx_calendario_2s_2026').valor.every(e=>F.ENG[e.engomado].per===e.periodo));
t('sin cifras no verificadas de Edomex en la página',['10.20','5.20','4.00'].every(x=>!s.includes(x))&&v('edomex_calendario').verificado===false&&v('edomex_tarifa_verificacion').verificado===false&&!/UMA\s*\d?\.?\d*\s*Edomex/.test(s));
t('toda cifra verificada usada tiene fuente y fecha',['uma_diaria_2026','cdmx_calendario_2s_2026','cdmx_tarifa_verificacion_uma','cdmx_multa_extemporanea_uma','cdmx_hnc_hologramas'].every(i=>v(i).verificado&&/^https?:/.test(v(i).fuente)&&v(i).fecha_consulta));
// Engomado
t('5 y 6 amarillo',F.engomado(5)==='amarillo'&&F.engomado(6)==='amarillo');
t('7 y 8 rosa, 3 y 4 rojo, 1 y 2 verde',F.engomado(7)==='rosa'&&F.engomado(8)==='rosa'&&F.engomado(3)==='rojo'&&F.engomado(4)==='rojo'&&F.engomado(1)==='verde'&&F.engomado(2)==='verde');
t('9 y 0 azul (borde 0)',F.engomado(9)==='azul'&&F.engomado(0)==='azul');
t('entradas inválidas = null',F.engomado(10)===null&&F.engomado(-1)===null&&F.engomado(2.5)===null&&F.engomado(NaN)===null&&F.engomado('5')===null);
t('todo dígito 0-9 tiene engomado',[0,1,2,3,4,5,6,7,8,9].every(x=>F.engomado(x)));
// Costos a mano
const c=F.costo(false);
t('base 5.625 × 117.31 = 659.87',c.base===659.87);
t('IVA 16 % = 105.58 y verificación 765.45',c.iva===105.58&&c.ver===765.45&&c.total===765.45&&c.multa===0);
const e=F.costo(true);
t('multa 20 × 117.31 = 2,346.20',e.multa===2346.2);
t('total con multa = 3,111.65',e.total===3111.65);
t('coincide con importes derivados de data.json',c.ver===v('cdmx_tarifa_verificacion_pesos_2026').valor&&e.multa===v('cdmx_multa_extemporanea_pesos_2026').valor);
// Estado
t('azul el 19-12-2026: en periodo',F.estado(0,'2026-12-19')==='en');
t('amarillo el 19-12-2026: terminó',F.estado(5,'2026-12-19')==='termino');
t('amarillo 31-08 en periodo, 01-09 ampliación, 16-09 terminó',F.estado(5,'2026-08-31')==='en'&&F.estado(5,'2026-09-01')==='ampliacion'&&F.estado(5,'2026-09-16')==='termino');
t('azul 02-01-2027 ampliación; 16-01-2027 otro año',F.estado(9,'2027-01-02')==='ampliacion'&&F.estado(9,'2027-01-16')==='otro');
t('antes de julio: antes; fecha mal formada: null',F.estado(5,'2026-06-30')==='antes'&&F.estado(5,'19/12/2026')===null&&F.estado(11,'2026-12-19')===null);
// HNC
t('holograma 1, terminación 5: lunes y dos sábados',(x=>x.limita&&x.dia==='lunes'&&x.sab==='dos'&&x.par===undefined)(F.hnc(5,'1')));
t('holograma 1, terminación 0: viernes, sin alternancia impar/par',(x=>x.dia==='viernes'&&!('par' in x))(F.hnc(0,'1')));
t('holograma 2 y sin holograma: todos los sábados',F.hnc(3,'2').sab==='todos'&&F.hnc(3,'sin').sab==='todos'&&F.hnc(3,'sin').dia==='miércoles');
t('0, 00 y Exento: sin limitación',['0','00','exento'].every(h=>F.hnc(1,h).limita===false));
t('holograma desconocido o dígito inválido = null',F.hnc(1,'9')===null&&F.hnc(12,'1')===null);
t('días: 1-2 jueves, 7-8 martes',F.hnc(2,'2').dia==='jueves'&&F.hnc(8,'2').dia==='martes');
// Contenido
const head=s.slice(0,s.indexOf('</head>'));
const title=head.match(/<title>(.*?)<\/title>/)[1],desc=head.match(/name="description" content="(.*?)"/)[1];
t('title ≤ 60 y description 120-160',title.length<=60&&desc.length>=120&&desc.length<=160);
t('canonical, AdSense y GA4 en head',head.includes('<link rel="canonical" href="https://costetaller.com/mx/verificacion-vehicular/">')&&head.includes('ca-pub-2830642800156066')&&head.includes('G-230DP62TQ4'));
t('un solo H1 y peso < 150 KB',(s.match(/<h1[ >]/g)||[]).length===1&&Buffer.byteLength(s)<150*1024);
t('enlaza a la guía de tenencia y a la portada',s.includes('href="/mx/guias/tenencia-vehicular-cdmx-edomex/"')&&s.includes('href="/"'));
t('el ejemplo resuelto cita los totales calculados',s.includes('765.45')&&s.includes('2,346.20')&&s.includes('3,111.65'));
t('FAQ del JSON-LD = FAQ visible (4-6)',(()=>{const ld=[...s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='FAQPage');const vis=[...s.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)];const un=h=>h.replace(/&lt;/g,'<').replace(/&amp;/g,'&');return ld.mainEntity.length>=4&&ld.mainEntity.length<=6&&ld.mainEntity.length===vis.length&&ld.mainEntity.every((q,i)=>q.name===un(vis[i][1])&&q.acceptedAnswer.text===un(vis[i][2]))})());
t('todos los JSON-LD parsean',[...s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].every(m=>JSON.parse(m[1]))&&true);
console.log(ok+'/'+n);process.exit(ok===n?0:1);
