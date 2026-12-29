const WA_NUM = '5511977218886'; // WhatsApp do restaurante (DDI + DDD + número)

/* ── ÍCONES SVG (inline, sem biblioteca externa) ─────────── */
const P = {
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  fish:'<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/>',
  utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  star:'<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  chef:'<path d="M6 13.87A4 4 0 0 1 7.5 6.1a4 4 0 0 1 7.35-1.02A4 4 0 0 1 18 13.87V21H6Z"/><path d="M6 17h12"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  trash:'<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  minus:'<path d="M5 12h14"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  cake:'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3"/>',
  wine:'<path d="M8 22h8M12 15v7M12 15a5 5 0 0 1-5-5c0-2 .5-4 2-8h6c1.5 4 2 6 2 8a5 5 0 0 1-5 5Z"/>'
};
const WA_PATH='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
function svg(name,s=18){
  if(name==='whatsapp') return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]||''}</svg>`;
}
function icons(root=document){
  root.querySelectorAll('i[data-i]').forEach(el=>{ if(!el.firstChild) el.innerHTML=svg(el.dataset.i,+el.dataset.s||18); });
}

/* ── CARDÁPIO ─────────────────────────────────────────────── */
// [id, nome, preço, categoria, descrição, detalhe, tags, imagem (opcional)]
const U=id=>`https://images.unsplash.com/${id}?w=500&h=300&fit=crop`;
const ITEMS = [
  [1,'Tartar de Atum com Abacate',78,'Entradas','Atum fresco, abacate maduro, gergelim, molho teriyaki e chips de batata-doce.','Serve 2 pessoas',['popular','chef'],U('photo-1546069901-ba9599a7e63c')],
  [2,'Ostras Frescas do Pacífico',120,'Entradas','Ostras frescas com limão-siciliano e molho de coentro.','12 unidades',['chef'],U('photo-1525302220185-c387a120886f')],
  [3,'Carpaccio de Salmão Norueguês',68,'Entradas','Finas fatias de salmão com alcaparras, rúcula e molho de mostarda e mel.','',[],U('photo-1579584425555-c3ce17fd4351')],
  [4,'Casquinha de Siri Especial',58,'Entradas','Siri desfiado gratinado com queijo, servido na casca.','4 unidades',['popular'],U('photo-1559314809-2b99056a8c4a')],
  [5,'Bolinho de Bacalhau',48,'Entradas','Bolinhos crocantes de bacalhau com maionese de limão.','6 unidades',['popular']],
  [6,'Ceviche de Peixe Branco',62,'Entradas','Peixe marinado no limão com cebola roxa, coentro, pimenta-dedo-de-moça e milho tostado.','',['spicy']],
  [7,'Lula à Dorê',56,'Entradas','Anéis de lula empanados e fritos na hora, com molho tártaro.','',[]],
  [8,'Camarão Empanado',64,'Entradas','Camarões grandes empanados em panko com molho agridoce.','8 unidades',['popular']],

  [9,'Salmão Grelhado ao Molho de Maracujá',115,'Principais','Filé de salmão grelhado com arroz de açafrão e legumes salteados.','300 g',['popular','chef'],U('photo-1467003909585-2f8a72700288')],
  [10,'Polvo à Lagareiro com Batatas',145,'Principais','Polvo cozido com batatas ao murro, azeite extravirgem e alho crocante.','',['chef'],U('photo-1632778149955-e80f8ceca2e8')],
  [11,'Caldeirada de Frutos do Mar',168,'Principais','Peixes, camarões, lulas e mexilhões em caldo apimentado, na panela de barro.','Serve 2 pessoas',['popular','spicy'],U('photo-1476224203421-9ac39bcb3327')],
  [12,'Camarão à Moranga',128,'Principais','Camarões ao molho cremoso dentro de moranga cabotiá assada.','',['popular']],
  [13,'Risoto de Lagosta e Açafrão',185,'Principais','Risoto cremoso de lagosta com açafrão e aspargos frescos.','Lagosta de 400 g',['chef']],
  [14,'Moqueca Capixaba de Peixe',138,'Principais','Peixe fresco cozido com tomate, pimentão, coentro e azeite de urucum, com arroz e pirão.','Serve 2 pessoas',['popular']],
  [15,'Bacalhau à Gomes de Sá',152,'Principais','Lascas de bacalhau com batatas, cebola, ovos cozidos e azeitonas pretas.','',['chef']],
  [16,'Robalo ao Molho de Alcaparras',124,'Principais','Filé de robalo grelhado com molho de manteiga, alcaparras e purê de mandioquinha.','250 g',[]],
  [17,'Paella Marinera',178,'Principais','Arroz com açafrão, camarões, lulas, mexilhões e peixe.','Serve 2 pessoas',['popular']],
  [18,'Espaguete aos Frutos do Mar',98,'Principais','Massa al dente com camarões, lulas e mexilhões em molho de tomate fresco.','',[]],
  [19,'Lagosta Grelhada com Manteiga de Ervas',210,'Principais','Lagosta grelhada com manteiga de ervas finas, arroz e legumes.','Lagosta de 400 g',['chef']],

  [20,'Mousse Trio de Frutas Tropicais',38,'Sobremesas','Três camadas de maracujá, manga e coco com calda de frutas vermelhas.','',['popular'],U('photo-1563729784474-d77dbb933a9e')],
  [21,'Petit Gâteau de Chocolate Belga',42,'Sobremesas','Bolo de chocolate meio amargo com recheio cremoso e sorvete de baunilha.','',['popular','chef'],U('photo-1578985545062-69928b1d9587')],
  [22,'Cheesecake de Frutas Vermelhas',36,'Sobremesas','Cheesecake cremoso com base de biscoito e calda de frutas vermelhas.','',[],U('photo-1565958011703-44f9829ba187')],
  [23,'Pudim de Leite Condensado',28,'Sobremesas','Pudim tradicional, cremoso e sem furinhos, com calda de caramelo.','',['popular']],
  [24,'Torta de Limão-Siciliano',34,'Sobremesas','Base crocante, creme de limão e merengue maçaricado.','',[]],
  [25,'Sorvete de Coco com Calda de Maracujá',30,'Sobremesas','Três bolas de sorvete de coco cremoso com calda de maracujá.','',[]],

  [26,'Caipirinha de Maracujá',32,'Bebidas','Maracujá fresco e cachaça artesanal.','400 ml',['popular'],U('photo-1514362545857-3bc16c4c7d1b')],
  [27,'Coquetel Ocean Blue',45,'Bebidas','Drink da casa com gin, blue curaçao e licor de algas.','Copo especial',['chef'],U('photo-1536935338788-846bb9981813')],
  [28,'Vinho Branco Chardonnay (taça)',38,'Bebidas','Vinho branco seco chileno que combina com frutos do mar.','250 ml',[],U('photo-1510812431401-41d2bd2722f3')],
  [29,'Espumante Brut (taça)',34,'Bebidas','Espumante seco e leve, ótimo para começar a refeição.','150 ml',[]],
  [30,'Cerveja Artesanal',24,'Bebidas','Pilsen artesanal gelada.','500 ml',[]],
  [31,'Limonada Suíça com Hortelã',16,'Bebidas','Limão batido com leite condensado, gelo e hortelã.','500 ml',['popular']],
  [32,'Suco Natural',14,'Bebidas','Laranja, maracujá, abacaxi com hortelã ou acerola.','400 ml',[]],
  [33,'Água Mineral',8,'Bebidas','Com ou sem gás.','500 ml',[]]
].map(([id,name,price,cat,desc,det,tags,img])=>({id,name,price,cat,desc,det,tags,img:`imagens/pratos/prato-${id}.jpg`}));

const CATS=['Entradas','Principais','Sobremesas','Bebidas'];
const CAT_ICON={Entradas:'fish',Principais:'utensils',Sobremesas:'cake',Bebidas:'wine'};
const TAG={popular:['star','Mais pedido'],chef:['chef','Especial do chef'],spicy:['flame','Apimentado']};
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

let cart=[]; // [{id, qty}]
let activeCat='Todos';

function cardHTML(it){
  const ph=`<div class="ph"><i data-i="${CAT_ICON[it.cat]}" data-s="44" style="color:rgba(6,182,212,.5)"></i></div>`;
  return `<article class="menu-card"><div class="thumb">${ph}<img src="${it.img}" alt="${esc(it.name)}" loading="lazy" onerror="this.remove()"></div>
    <div class="card-body">
      <div class="card-top"><h3>${esc(it.name)}</h3><span class="price">${brl(it.price)}</span></div>
      <p class="card-desc">${esc(it.desc)}</p>
      ${it.det?`<p class="card-det">${esc(it.det)}</p>`:''}
      ${it.tags.length?`<div class="card-tags">${it.tags.map(t=>`<span class="tag tag-${t}"><i data-i="${TAG[t][0]}" data-s="12"></i>${TAG[t][1]}</span>`).join('')}</div>`:''}
      <button class="btn-cart" data-add="${it.id}"><i data-i="cart" data-s="16"></i>Adicionar ao pedido</button>
    </div></article>`;
}
function renderFilters(){
  document.getElementById('catFilters').innerHTML=['Todos',...CATS].map(c=>`<button class="cat-btn${c===activeCat?' active':''}" data-cat="${c}">${c}</button>`).join('');
}
function renderMenu(){
  const wrap=document.getElementById('menuContent');
  const list=activeCat==='Todos'?CATS:[activeCat];
  wrap.innerHTML=list.map(c=>`<section class="cat-section"><h3 class="cat-title"><i data-i="${CAT_ICON[c]}" data-s="26"></i>${c}</h3><div class="menu-grid">${ITEMS.filter(i=>i.cat===c).map(cardHTML).join('')}</div></section>`).join('');
  renderFilters(); icons(wrap); icons(document.getElementById('catFilters'));
}

/* ── NAVEGAÇÃO ────────────────────────────────────────────── */
function goPage(page){
  ['home','menu','reservation'].forEach(p=>document.getElementById(p+'Page').classList.toggle('hidden',p!==page));
  document.querySelectorAll('.nav-links button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  if(page==='menu'){activeCat='Todos';renderMenu();}
  window.scrollTo(0,0);
}

/* ── CARRINHO ─────────────────────────────────────────────── */
const total=()=>cart.reduce((s,l)=>s+l.qty*ITEMS.find(i=>i.id===l.id).price,0);
const count=()=>cart.reduce((s,l)=>s+l.qty,0);

function addCart(id){
  const l=cart.find(l=>l.id===id); l?l.qty++:cart.push({id,qty:1});
  updateBadge(); toast(`${ITEMS.find(i=>i.id===id).name} adicionado`);
}
function changeQty(id,d){
  const l=cart.find(l=>l.id===id); if(!l) return;
  l.qty+=d; if(l.qty<=0) cart=cart.filter(x=>x.id!==id);
  updateBadge(); renderCart();
}
function removeItem(id){ cart=cart.filter(l=>l.id!==id); updateBadge(); renderCart(); }
function clearCart(){ cart=[]; updateBadge(); closeCart(); }
function updateBadge(){
  const n=count();
  document.getElementById('cartBadge').classList.toggle('hidden',n===0);
  document.getElementById('cartQty').textContent=`${n} ${n===1?'item':'itens'}`;
}
function openCart(){ renderCart(); document.getElementById('cartModal').classList.remove('hidden'); }
function closeCart(){ document.getElementById('cartModal').classList.add('hidden'); }
function renderCart(){
  const m=document.getElementById('cartModal');
  const head=`<div class="modal-head"><h3><i data-i="cart" data-s="22"></i>Seu pedido</h3><button class="icon-btn" data-close aria-label="Fechar"><i data-i="x" data-s="22"></i></button></div>`;
  if(!cart.length){ m.innerHTML=`<div class="modal">${head}<p class="empty">Seu pedido está vazio.</p></div>`; icons(m); return; }
  m.innerHTML=`<div class="modal">${head}
    ${cart.map(l=>{const it=ITEMS.find(i=>i.id===l.id);return `<div class="cart-row">
      <div class="cart-info"><div class="cart-name">${esc(it.name)}</div><div class="cart-unit">${brl(it.price)} cada</div></div>
      <div class="qty"><button data-qty="${it.id}" data-d="-1" aria-label="Diminuir"><i data-i="minus" data-s="14"></i></button><span>${l.qty}</span><button data-qty="${it.id}" data-d="1" aria-label="Aumentar"><i data-i="plus" data-s="14"></i></button></div>
      <div class="cart-sub">${brl(it.price*l.qty)}</div>
      <button class="icon-btn del" data-rm="${it.id}" aria-label="Remover"><i data-i="trash" data-s="16"></i></button></div>`;}).join('')}
    <div class="cart-total"><span>Total</span><span>${brl(total())}</span></div>
    <button class="btn-order" data-order><i data-i="whatsapp" data-s="20"></i>Enviar pedido pelo WhatsApp</button>
    <button class="btn-clear" data-clear>Esvaziar pedido</button></div>`;
  icons(m);
}
function sendOrder(){
  const lines=['*Pedido - Restaurante Aquário*','',...cart.map(l=>{const it=ITEMS.find(i=>i.id===l.id);return `${l.qty}x ${it.name} - ${brl(it.price*l.qty)}`;}),'',`*Total: ${brl(total())}*`];
  window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank');
}

/* ── RESERVA → WHATSAPP ───────────────────────────────────── */
function sendReservation(){
  const v=id=>document.getElementById(id).value.trim();
  const bad=(f,m,id)=>{document.getElementById(f).closest('.field').classList.add('err');document.getElementById(id).textContent=m;return true;};
  document.querySelectorAll('#reservationPage .field.err').forEach(f=>f.classList.remove('err'));
  document.querySelectorAll('#reservationPage .msg').forEach(m=>m.textContent='');
  let err=false;
  if(v('rName').length<3) err=bad('rName','Informe seu nome completo.','mName');
  const digits=v('rPhone').replace(/\D/g,'');
  if(!(digits.length===10||(digits.length===11&&digits[2]==='9'))||+digits.slice(0,2)<11) err=bad('rPhone','Telefone inválido. Use DDD + número.','mPhone');
  const d=v('rDate');
  if(!d) err=bad('rDate','Escolha uma data.','mDate');
  else if(d<todayStr()) err=bad('rDate','Essa data já passou.','mDate');
  else if(CFG.closedDays.includes(new Date(d+'T12:00:00').getDay())) err=bad('rDate','Fechamos nesse dia. Escolha outra data.','mDate');
  else if(document.getElementById('rTime').selectedOptions[0].disabled) err=bad('rDate','Sem horários livres nessa data. Escolha outra.','mDate');
  if(err){ toast('Revise os campos destacados.',true); return; }
  const dateStr=new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  resData={name:v('rName'),phone:v('rPhone'),dateStr,time:v('rTime'),people:v('rPeople'),notes:v('rNotes')};
  const m=document.getElementById('confirmModal');
  m.innerHTML=`<div class="modal"><div class="modal-head"><h3><i data-i="check" data-s="22"></i>Confirme sua reserva</h3><button class="icon-btn" data-cclose aria-label="Fechar"><i data-i="x" data-s="22"></i></button></div>
  <ul class="sum"><li><span>Nome</span><span>${esc(resData.name)}</span></li><li><span>Telefone</span><span>${esc(resData.phone)}</span></li><li><span>Data</span><span>${esc(dateStr)}</span></li><li><span>Horário</span><span>${esc(resData.time)}</span></li><li><span>Pessoas</span><span>${esc(resData.people)}</span></li>${resData.notes?`<li><span>Observações</span><span>${esc(resData.notes)}</span></li>`:''}</ul>
  <p class="hint" style="margin-bottom:16px">A reserva só vale depois que o restaurante confirmar pelo WhatsApp.</p>
  <div class="btn-row"><button data-cclose>Corrigir</button><button class="go" data-cgo>Abrir WhatsApp</button></div></div>`;
  icons(m); m.classList.remove('hidden');
}

/* ── TOAST ────────────────────────────────────────────────── */
function toast(msg,warn){
  const t=document.createElement('div'); t.className='toast'; if(warn) t.style.background='#b45309';
  t.innerHTML=`<i data-i="${warn?'info':'check'}" data-s="18"></i><span>${esc(msg)}</span>`;
  document.body.appendChild(t); icons(t);
  setTimeout(()=>t.remove(),2600);
}

/* ── EVENTOS ──────────────────────────────────────────────── */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-go],[data-page],[data-cat],[data-add],[data-qty],[data-rm],[data-close],[data-order],[data-clear]');
  if(t){
    const d=t.dataset;
    if(d.go) goSection(d.go);
    else if(d.page) goPage(d.page);
    else if(d.cat){activeCat=d.cat;renderMenu();}
    else if(d.add) addCart(+d.add);
    else if(d.qty) changeQty(+d.qty,+d.d);
    else if(d.rm) removeItem(+d.rm);
    else if('close' in d) closeCart();
    else if('order' in d) sendOrder();
    else if('clear' in d) clearCart();
    return;
  }
  if(e.target.id==='cartModal') closeCart();           // clique fora do modal
  if(e.target.closest('#cartBadge')) openCart();
  if(e.target.closest('#btnReserve')) sendReservation();
});
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){closeCart();closeConfirm();} });

icons();

/* ── V2: dados do restaurante (edite aqui) ───────────────── */
const CFG={
  closedDays:[1],                              // 0=dom ... 6=sáb. Aqui: fechado às segundas
  hours:[['Terça a quinta','18h às 23h'],['Sexta e sábado','18h às 00h'],['Domingo','12h às 22h'],['Segunda','Fechado']],
  address:'Endereço do restaurante, cidade - UF',   // ← troque pelo endereço real
  instagram:'restauranteaquario'                    // ← @ do Instagram, sem o @
};
const REVIEWS=[ // ← troque por avaliações reais de clientes
  ['M. Souza',5,'Ficar rodeado pelos aquários enquanto come é uma experiência diferente. A moqueca estava excelente.'],
  ['R. Lima',5,'Atendimento atencioso e frutos do mar muito frescos. Voltamos para o aniversário da minha mãe.'],
  ['C. Alves',4,'Ambiente lindo e sobremesas ótimas. Vale reservar com antecedência nos fins de semana.']
];
const GALLERY=[['Aquário 360°','galeria-1'],['Ambiente interno','galeria-2'],['Mesas e decoração','galeria-3'],['Frutos do mar da casa','galeria-4'],['Sobremesas','galeria-5'],['Clientes no salão','galeria-6']];
const FAQ=[
  ['Preciso reservar?','Recomendamos reservar, principalmente nos fins de semana. Use o formulário e confirme pelo WhatsApp.'],
  ['Vocês atendem restrições alimentares?','Informe alergias e restrições no campo de observações da reserva ou avise a equipe ao chegar.'],
  ['Como funciona o pedido pelo site?','Monte o pedido no cardápio e envie pelo WhatsApp. O restaurante confirma valores e prazo.'],
  ['Posso levar crianças?','Sim. Peça mesa mais próxima dos aquários nas observações da reserva.']
];
let resData=null;
const todayStr=()=>{const n=new Date();return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;};
const waUrl=t=>`https://wa.me/${WA_NUM}${t?'?text='+encodeURIComponent(t):''}`;

function goSection(id){ goPage('home'); setTimeout(()=>document.getElementById(id).scrollIntoView({behavior:'smooth'}),30); }
function closeConfirm(){ document.getElementById('confirmModal').classList.add('hidden'); }
function updateTimes(){
  const sel=document.getElementById('rTime'),d=document.getElementById('rDate').value,now=new Date();
  [...sel.options].forEach(o=>{const [h,m]=o.value.split(':').map(Number);o.disabled=d===todayStr()&&(h*60+m)<=now.getHours()*60+now.getMinutes()+60;});
  if(sel.selectedOptions[0]?.disabled){const f=[...sel.options].find(o=>!o.disabled);if(f)sel.value=f.value;}
  document.getElementById('hTime').textContent=[...sel.options].every(o=>o.disabled)?'Sem horários livres hoje. Escolha outra data.':'Horários já passados ficam desabilitados.';
}
function initV2(){
  const hl=ITEMS.filter(i=>i.tags.includes('chef')).slice(0,3);
  document.getElementById('highlights').innerHTML=hl.map(cardHTML).join('');
  document.getElementById('gallery').innerHTML=GALLERY.map(([t,f])=>`<figure><i data-i="image" data-s="44"></i><img src="imagens/${f}.jpg" alt="${t}" loading="lazy" onerror="this.remove()"><figcaption>${t}</figcaption></figure>`).join('');
  document.getElementById('reviews').innerHTML=REVIEWS.map(([n,s,t])=>`<div class="rev"><div class="stars" aria-label="${s} de 5 estrelas">${svg('star',16).repeat(s)}</div><p>${esc(t)}</p><b>${esc(n)}</b></div>`).join('');
  document.getElementById('hours').innerHTML=CFG.hours.map(([d,h])=>`<li><b>${d}:</b> ${h}</li>`).join('');
  document.getElementById('addr').textContent=CFG.address;
  document.getElementById('mapLink').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CFG.address);
  document.getElementById('waLink').href=waUrl('');
  document.getElementById('igLink').href='https://instagram.com/'+CFG.instagram;
  document.getElementById('faqList').innerHTML=FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
  document.getElementById('rDate').min=todayStr();
  document.getElementById('rDate').addEventListener('change',updateTimes);
  document.getElementById('rPhone').addEventListener('input',e=>{
    let d=e.target.value.replace(/\D/g,'').slice(0,11);
    e.target.value=d.length>6?`(${d.slice(0,2)}) ${d.slice(2,d.length>10?7:6)}-${d.slice(d.length>10?7:6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d;
  });
  const cm=document.getElementById('confirmModal');
  cm.addEventListener('click',e=>{
    if(e.target===cm||e.target.closest('[data-cclose]')) closeConfirm();
    else if(e.target.closest('[data-cgo]')){
      const r=resData;
      window.open(waUrl(['*Reserva - Restaurante Aquário*','',`*Nome:* ${r.name}`,`*Telefone:* ${r.phone}`,`*Data:* ${r.dateStr}`,`*Horário:* ${r.time}`,`*Pessoas:* ${r.people}`,r.notes?`*Observações:* ${r.notes}`:null,'','Gostaria de confirmar minha reserva. Obrigado!'].filter(l=>l!==null).join('\n')),'_blank');
      closeConfirm();
    }
  });
  updateTimes(); icons();
}
initV2();
