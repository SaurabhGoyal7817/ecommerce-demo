let cartCount = 0;
const cartBtn = document.querySelector(".cart");

function addToCart(){
cartCount++;
cartBtn.innerText = "Cart 🛒 (" + cartCount + ")";
}

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
cards.forEach(card=>{
const top = card.getBoundingClientRect().top;
if(top < window.innerHeight - 100){
card.classList.add("show");
}
});
});