const products=[
{id:1,name:"Vestido Aurora",cat:"Vestidos",price:79.90,img:"images/look-01.jpg",tag:"FAVORITO"},
{id:2,name:"Vestido Siena",cat:"Vestidos",price:89.90,img:"images/look-02.jpg",tag:"NUEVO"},
{id:3,name:"Blusa Serena",cat:"Blusas",price:49.90,img:"images/look-03.jpg",tag:"ESENCIAL"},
{id:4,name:"Blusa Lía",cat:"Blusas",price:45.90,img:"images/look-04.jpg",tag:"NUEVO"},
{id:5,name:"Pantalón Roma",cat:"Pantalones",price:69.90,img:"images/look-05.jpg",tag:"VERSÁTIL"},
{id:6,name:"Pantalón Siena",cat:"Pantalones",price:74.90,img:"images/look-06.jpg",tag:"FAVORITO"},
{id:7,name:"Falda Olivia",cat:"Faldas",price:54.90,img:"images/look-07.jpg",tag:"NUEVO"},
{id:8,name:"Falda Celeste",cat:"Faldas",price:59.90,img:"images/look-08.jpg",tag:"ESENCIAL"},
{id:9,name:"Conjunto Alma",cat:"Conjuntos",price:99.90,img:"images/look-09.jpg",tag:"CONJUNTO"},
{id:10,name:"Conjunto Dalia",cat:"Conjuntos",price:109.90,img:"images/look-10.jpg",tag:"NUEVO"},
{id:11,name:"Vestido Florencia",cat:"Vestidos",price:94.90,img:"images/look-11.jpg",tag:"EDICIÓN ESPECIAL"},
{id:12,name:"Blusa Magnolia",cat:"Blusas",price:52.90,img:"images/look-12.jpg",tag:"FAVORITO"}];
let cart=[];const money=n=>"S/ "+n.toFixed(2),grid=document.getElementById("products");
function drawProducts(category="Todos"){grid.innerHTML="";products.filter(p=>category==="Todos"||p.cat===category).forEach(p=>{const el=document.createElement("article");el.className="product-card";el.innerHTML=`<div class="product-image"><img src="${p.img}" alt="${p.name}: modelo de ropa femenina" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><span class="product-category">${p.cat.toUpperCase()}</span><h3>${p.name}</h3><div class="product-price">${money(p.price)}</div><button class="add" data-add="${p.id}">AGREGAR A MI BOLSA +</button></div>`;grid.append(el)})}
drawProducts();
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");drawProducts(b.dataset.category)});
const cartEl=document.getElementById("cart"),shade=document.getElementById("shade");function openCart(){cartEl.classList.add("open");shade.classList.add("show")}function closeCart(){cartEl.classList.remove("open");shade.classList.remove("show")}
document.getElementById("openCart").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;shade.onclick=closeCart;
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const item=cart.find(x=>x.id===p.id);if(item)item.qty++;else cart.push({...p,qty:1});drawCart();toast(p.name+" se agregó a tu bolsa")});
function drawCart(){document.getElementById("count").textContent=cart.reduce((s,p)=>s+p.qty,0);document.getElementById("cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${p.qty} × ${money(p.price)}</small><br><button class="remove" data-remove="${p.id}">QUITAR</button></div><strong>${money(p.qty*p.price)}</strong></div>`).join(""):'<p class="empty">Tu bolsa está vacía. Descubre la colección y elige tus favoritos.</p>';document.getElementById("total").textContent=money(cart.reduce((s,p)=>s+p.qty*p.price,0))}
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(p=>p.id!==Number(b.dataset.remove));drawCart()});
document.getElementById("checkout").onclick=()=>{if(!cart.length){toast("Agrega una prenda para continuar");return}window.open("https://web.whatsapp.com/","_blank");toast("Abre WhatsApp Web para continuar con tu pedido.")};
// Inicio de sesión sencillo con saludo personalizado.
const backdrop=document.getElementById("authBackdrop"),authForm=document.getElementById("authForm");
const authName=document.getElementById("authName"),loginButton=document.getElementById("openAuth");
function openAuth(){backdrop.classList.add("show");backdrop.setAttribute("aria-hidden","false");authName.focus()}
function closeAuth(){backdrop.classList.remove("show");backdrop.setAttribute("aria-hidden","true")}
function updateLogin(name){
  if(name){loginButton.textContent="HOLA, "+name.toLocaleUpperCase("es");loginButton.title="Haz clic para cerrar sesión";loginButton.setAttribute("aria-label","Cerrar sesión de "+name)}
  else{loginButton.textContent="INICIAR SESIÓN";loginButton.title="Iniciar sesión";loginButton.setAttribute("aria-label","Iniciar sesión")}
}
function restoreSession(){
  try{const session=JSON.parse(localStorage.getItem("esencia_textil_session")||"null");if(session&&session.name)updateLogin(session.name)}catch(error){localStorage.removeItem("esencia_textil_session")}
}
loginButton.addEventListener("click",()=>{
  const session=JSON.parse(localStorage.getItem("esencia_textil_session")||"null");
  if(session&&session.name){localStorage.removeItem("esencia_textil_session");updateLogin("");toast("Sesión cerrada correctamente");}
  else openAuth();
});
document.getElementById("closeAuth").addEventListener("click",closeAuth);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeAuth()});
authForm.addEventListener("submit",e=>{
  e.preventDefault();
  const name=authName.value.trim().replace(/\s+/g," ");
  if(!name){toast("Escribe tu nombre para continuar");return}
  localStorage.setItem("esencia_textil_session",JSON.stringify({name}));
  updateLogin(name);closeAuth();authForm.reset();toast("¡Hola, "+name+"! Bienvenida a ESENCIA TEXTIL.");
});
restoreSession();
