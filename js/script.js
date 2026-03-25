let cart = [];
const categories = {

drinks:[
"Coke - 10% OFF",
"Sprite - 15% OFF",
"Pepsi - 20% OFF"
],

beverages:[
"Tea - 10% OFF",
"Coffee - 15% OFF",
"Milo - 20% OFF"
],

groceries:[
"Rice - 5% OFF",
"Beans - 10% OFF",
"Oil - 15% OFF"
],

biscuits:[
"Oreo - 10% OFF",
"Chips Ahoy - 15% OFF",
"Digestive - 20% OFF"
],

soap:[
"Dove Soap - 10% OFF",
"Colgate - 15% OFF",
"Dettol - 20% OFF"
]

};

let currentCategory = [];

function showCategory(category){

currentCategory = shuffleArray(categories[category]);;

renderCards();
}

function renderCards(){

const container = document.getElementById("cardContainer");

container.innerHTML="";

currentCategory.forEach(product=>{

const card=document.createElement("div");
card.className="card";

card.innerHTML=
`<div class="card-inner">

<div class="card-front">
🎁 Click To Reveal
</div>

<div class="card-back">
${product}
</div>

</div>`
;

card.onclick = () => {

  card.classList.toggle("flipped");

  if (!card.classList.contains("added")) {

    cart.push(product);
    card.classList.add("added");

    updateCart();

  }

};

container.appendChild(card);

});
}

function shuffleArray(array){
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a,b) => a.sort - b.sort)
    .map(obj => obj.value);
}

function updateCart(){

const list = document.getElementById("cartList");
list.innerHTML="";

cart.forEach(item=>{
const li=document.createElement("li");
li.textContent=item;
list.appendChild(li);
});

}

function checkout(){

if(cart.length === 0){
alert("Cart is empty");
return;
}

const message =
"Hello, I want to order:\n\n" +
cart.join("\n");

const phone = "2349161131673"; // your number

const url =
`https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");

}
