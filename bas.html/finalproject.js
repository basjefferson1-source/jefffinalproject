let cart = [];

// LOAD SAVED CART
window.onload = function(){

  let savedCart = localStorage.getItem("cart");

  if(savedCart){
    cart = JSON.parse(savedCart);
    updateCart();
  }
}

// ADD TO CART
function addToCart(name, price, button){

  let existing = cart.find(item => item.name === name);

  if(existing){
    alert("Already in cart!");
    return;
  }

  cart.push({
    name:name,
    price:price,
    qty:1
  });

  button.disabled = true;
  button.innerText = "Already in Cart";

  saveCart();
  updateCart();
}

// UPDATE CART
function updateCart(){

  let cartItems = document.getElementById("cartItems");
  let total = document.getElementById("total");
  let cartCount = document.getElementById("cartCount");
  let empty = document.getElementById("empty");

  cartItems.innerHTML = "";

  let totalPrice = 0;
  let totalItems = 0;

  if(cart.length === 0){
    empty.style.display = "block";
  } else {
    empty.style.display = "none";
  }

  cart.forEach((item,index)=>{

    let subtotal = item.price * item.qty;

    totalPrice += subtotal;
    totalItems += item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">

        <div>
          <h4>${item.name}</h4>

          <p>
            ₱${item.price} x ${item.qty}
            = ₱${subtotal}
          </p>
        </div>

        <div class="cart-buttons">

          <button class="qty-btn"
          onclick="changeQty(${index},1)">
          +
          </button>

          <button class="qty-btn"
          onclick="changeQty(${index},-1)">
          -
          </button>

          <button class="remove-btn"
          onclick="removeItem(${index})">
          Remove
          </button>

        </div>

      </div>
    `;
  });

  total.innerText = totalPrice;
  cartCount.innerText = totalItems;

  saveCart();
}

// CHANGE QUANTITY
function changeQty(index, value){

  cart[index].qty += value;

  if(cart[index].qty <= 0){
    removeItem(index);
  }

  updateCart();
}

// REMOVE ITEM
function removeItem(index){

  let removedName = cart[index].name;

  cart.splice(index,1);

  let buttons = document.querySelectorAll(".card");

  buttons.forEach(card => {

    let title = card.querySelector("h2").innerText;

    if(title === removedName){

      let btn = card.querySelector("button");

      btn.disabled = false;
      btn.innerText = "Add to Cart";
    }
  });

  updateCart();
}

// CLEAR CART
function clearCart(){

  cart = [];

  let btns = document.querySelectorAll(".add-btn");

  btns.forEach(btn=>{
    btn.disabled = false;
    btn.innerText = "Add to Cart";
  });

  updateCart();
}

// CHECKOUT
function checkout(){

  if(cart.length === 0){
    alert("Cart is empty!");
  } else {
    alert("Checkout Successful!");
  }
}

// SAVE LOCAL STORAGE
function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// SEARCH PRODUCT
document.getElementById("search")
.addEventListener("keyup", function(){

  let value = this.value.toLowerCase();

  let cards = document.querySelectorAll(".card");

  cards.forEach(card=>{

    let name = card.querySelector("h2")
    .innerText.toLowerCase();

    if(name.includes(value)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

});