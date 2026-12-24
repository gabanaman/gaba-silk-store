/*
  GABA SILK STORE - SIMPLE STORE SETTINGS
  1) Replace the WhatsApp number below with your 10-digit Indian number, including 91.
  2) Replace the UPI ID with your verified merchant/personal UPI ID.
  3) Edit the PRODUCTS list with your real items, prices and photo file names.
*/
const STORE_WHATSAPP = "918168377466"; // Example format: 919876543210
const STORE_UPI_ID = "yourupi@bank";   // Replace with your verified UPI ID
const STORE_NAME = "Gaba Silk Store";

const PRODUCTS = [
  {id:1,name:"Printed Unstitched Suit",category:"suits",price:1499,description:"Three-piece printed fabric set",image:"",tag:"Popular"},
  {id:2,name:"Elegant Unstitched Suit",category:"suits",price:1899,description:"Elegant suit fabric collection",image:"",tag:"New"},
  {id:3,name:"Everyday Unstitched Suit",category:"suits",price:1199,description:"Comfortable everyday fabric",image:"",tag:""},
  {id:4,name:"Premium Unstitched Suit",category:"suits",price:2299,description:"Premium occasion-wear fabric",image:"",tag:""},
  {id:5,name:"Men's Formal Shirt",category:"mens",price:999,description:"Smart formal shirt",image:"",tag:"Popular"},
  {id:6,name:"Men's Formal Trousers",category:"mens",price:1199,description:"Classic formal trousers",image:"",tag:""},
  {id:7,name:"Shirt & Trouser Set",category:"mens",price:1999,description:"Coordinated formal wear set",image:"",tag:"New"},
  {id:8,name:"Casual Men's Shirt",category:"mens",price:899,description:"Easy everyday style",image:"",tag:""}
];

let cart = [];
let activeFilter = "all";
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
const toast = document.getElementById("toast");

function showToast(message){
  toast.textContent = message; toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2200);
}
function renderProducts(){
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  const shown = PRODUCTS.filter(p=>(activeFilter==="all"||p.category===activeFilter) &&
    (p.name.toLowerCase().includes(term)||p.description.toLowerCase().includes(term)));
  grid.innerHTML = shown.length ? shown.map(p=>`
    <article class="product-card">
      <div class="product-image">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'">` : `<div class="product-placeholder"><div><span>G</span><small>ADD YOUR PRODUCT PHOTO</small></div></div>`}
        ${p.tag?`<span class="product-tag">${p.tag}</span>`:""}
      </div>
      <div class="product-info">
        <span class="product-category">${p.category==="suits"?"Unstitched suits":"Pant & shirt"}</span>
        <h3>${p.name}</h3>
        <div class="product-meta"><span class="price">${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">+ Add to bag</button></div>
      </div>
    </article>`).join("") : `<div class="no-results">No products found. Try another search.</div>`;
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++; else cart.push({id,qty:1});
  updateCart(); showToast("Added to your bag");
}
function updateCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartCount").textContent=count;
  const items=document.getElementById("cartItems");
  if(!cart.length){items.innerHTML='<p class="empty-cart">Your bag is waiting for something lovely.</p>';}
  else items.innerHTML=cart.map(x=>{
    const p=PRODUCTS.find(y=>y.id===x.id);
    return `<div class="cart-line"><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="qty-controls"><button onclick="changeQty(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${p.id},1)">+</button><button onclick="removeItem(${p.id})" aria-label="Remove item">×</button></div></div><span class="cart-line-price">${money(p.price*x.qty)}</span></div>`;
  }).join("");
  document.getElementById("cartTotal").textContent=money(cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0));
}
function changeQty(id,delta){const x=cart.find(y=>y.id===id);if(!x)return;x.qty+=delta;if(x.qty<=0)cart=cart.filter(y=>y.id!==id);updateCart();}
function removeItem(id){cart=cart.filter(x=>x.id!==id);updateCart();}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
function orderText(){
  const lines=cart.map(x=>{const p=PRODUCTS.find(y=>y.id===x.id);return `• ${p.name} x ${x.qty} = ${money(p.price*x.qty)}`;});
  const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
  return `Hello ${STORE_NAME}! I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery charges and payment details.`;
}
function validCart(){if(!cart.length){showToast("Your bag is empty");return false;}return true;}
function validWhatsApp(){if(!/^91\d{10}$/.test(STORE_WHATSAPP)){showToast("Store WhatsApp number needs to be set in script.js");return false;}return true;}
function whatsappOrder(){if(!validCart()||!validWhatsApp())return;window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(orderText())}`,"_blank");}
function upiPay(){
  if(!validCart())return;
  if(!STORE_UPI_ID||STORE_UPI_ID==="yourupi@bank"){showToast("Add your verified UPI ID in script.js first");return;}
  const total=cart.reduce((s,x)=>s+PRODUCTS.find(p=>p.id===x.id).price*x.qty,0);
  const url=`upi://pay?pa=${encodeURIComponent(STORE_UPI_ID)}&pn=${encodeURIComponent(STORE_NAME)}&am=${total}&cu=INR&tn=${encodeURIComponent("Gaba Silk Store order")}`;
  window.location.href=url;
  showToast("Complete payment in your UPI app, then share your order with the store.");
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;renderProducts();
}));
document.querySelectorAll("[data-category-link]").forEach(a=>a.addEventListener("click",()=>{activeFilter=a.dataset.categoryLink;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();}));
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("whatsappCheckout").addEventListener("click",whatsappOrder);
document.getElementById("upiCheckout").addEventListener("click",upiPay);
document.getElementById("contactWhatsApp").addEventListener("click",()=>{if(validWhatsApp())window.open(`https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent("Hello Gaba Silk Store, I would like to know more about your collection.")}`,"_blank");});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();updateCart();

document.addEventListener("DOMContentLoaded", function() {
    const logo = document.querySelector(".logo");

    logo.addEventListener("click", function() {
        logo.classList.toggle("active");
    });
});
