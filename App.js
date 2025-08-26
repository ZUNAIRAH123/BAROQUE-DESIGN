
const countryBtn = document.getElementById("countryBtn");

// Create the country selection card dynamically
const countryCard = document.createElement("div");
countryCard.id = "countryCard";
countryCard.style.cssText = `
  display:none;
  position:absolute;
  top:30px; right:0;
  background:#fff;
  box-shadow:0 4px 8px rgba(0,0,0,0.2);
  padding:15px;
  border-radius:8px;
  width:400px;
  z-index:999;
  font-family: Arial;
`;
countryCard.innerHTML = `
  <h4 style="margin-top:0;">Are you in the right place?</h4> <br/>
  <p>Please select your shipping country.</p> </br>
  <p>Buy from the country of your choice. Remember that we can only ship your order to addresses located in the chosen country.</p> </br>
  <p>Country</p> </br>
    <p>Pakistan</p> </br>
  <button style="margin-top:10px;padding:8px 15px;background:#333;color:#fff;border:none;cursor:pointer;border-radius:4px;">
    Shop NOW
  </button>
`;
document.querySelector(".right").appendChild(countryCard);

// Toggle card on click
countryBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  countryCard.style.display = countryCard.style.display === "block" ? "none" : "block";
});

// Close card when clicking outside
document.addEventListener("click", (e) => {
  if (!countryBtn.contains(e.target) && !countryCard.contains(e.target)) {
    countryCard.style.display = "none";
  }
});



// MENU SIDEBAR
const menuBtn = document.getElementById("menuBtn");

const sideMenu = document.createElement("div");
sideMenu.style.cssText = `
  position:fixed;top:0;left:-100%;width:300px;height:100%;
  background:#fff;box-shadow:2px 0 8px rgba(0,0,0,0.2);
  transition:0.3s;padding:20px;z-index:999;
`;
sideMenu.innerHTML = `
  <div style="margin-top:72px;">
    <span id="closeBtn" style="font-size:24px;cursor:pointer;position:absolute;top:10px;right:15px;">&times;</span>
    <ul style="list-style:none;padding:0;font-size:18px;">
    
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">

<form>
  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="EID LAWN" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>

  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="UN STITCHED" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>

  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="STITCHED" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>

  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="READY TO WEAR" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>

  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="ESSENTIALS" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>

  <div style="position:relative; margin-bottom:10px;">
    <input type="text" placeholder="CHANTELLE" style="width:250px;height:40px;font-size:16px;padding:8px 35px 8px 8px;border:1px solid #ccc;border-radius:5px;">
    <i class="fa-solid fa-angle-right" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); color:#666; font-size:16px;"></i>
  </div>
</form>
    </ul>
    <div style="margin-top:15px;text-align:center;font-size:22px;">
      <i class="fa-brands fa-facebook" style="margin:0 8px;"></i>
      <i class="fa-brands fa-youtube" style="margin:0 8px;"></i>
      <i class="fa-brands fa-instagram" style="margin:0 8px;"></i>
      <i class="fa-brands fa-tiktok" style="margin:0 8px;"></i>
      <i class="fa-brands fa-whatsapp" style="margin:0 8px;"></i>
    </div>
  </div>
`;
document.body.appendChild(sideMenu);
const closeBtn = sideMenu.querySelector("#closeBtn");

menuBtn.addEventListener("click", () => {
  sideMenu.style.left = sideMenu.style.left === "0px" ? "-100%" : "0";
});
closeBtn.addEventListener("click", () => {
  sideMenu.style.left = "-100%";
});

// COUNTRY DROPDOWN


// CART PANEL
const cartIcon = document.getElementById("cartIcon");
const cartCount = document.createElement("span");
cartCount.style.cssText = `
  position:absolute;
  top:-8px; right:-10px;
  background:red;
  color:#fff;
  border-radius:50%;
  padding:2px 6px;
  font-size:12px;
`;
cartCount.textContent = "0";
cartIcon.style.position = "relative";
cartIcon.appendChild(cartCount);

const cartPanel = document.createElement("div");
cartPanel.style.cssText = `
  position: fixed;
  top: 0; right: -400px;
  width: 350px;
  height: 100%;
  background: #fff;
  box-shadow: -2px 0 8px rgba(0,0,0,0.2);
  transition: 0.3s;
  padding: 20px;
  z-index: 1000;
  overflow-y: auto;
`;
cartPanel.innerHTML = `
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <h2 style="margin:0;">Your Cart</h2>
    <span id="cartClose" style="font-size:24px;cursor:pointer;">&times;</span>
  </div>
  <hr style="margin:10px 0;">
  <div id="cartItems"></div>
  <button id="clearCart" style="margin-top:15px;width:100%;padding:10px;background:#333;color:#fff;border:none;cursor:pointer;">
    Clear Cart
  </button>
`;
document.body.appendChild(cartPanel);

const cartItemsContainer = cartPanel.querySelector("#cartItems");
const cartClose = cartPanel.querySelector("#cartClose");
const clearCart = cartPanel.querySelector("#clearCart");

cartIcon.addEventListener("click", () => {
  cartPanel.style.right = cartPanel.style.right === "0px" ? "-400px" : "0";
});
cartClose.addEventListener("click", () => {
  cartPanel.style.right = "-400px";
});
clearCart.addEventListener("click", () => {
  cartItemsContainer.innerHTML = "";
  updateCartCount();
});

function updateCartCount() {
  const count = cartItemsContainer.children.length;
  cartCount.textContent = count;
  cartCount.style.display = count > 0 ? "inline-block" : "none";
}

document.querySelectorAll(".shop-card, .shop-card1").forEach((shopCard) => {
  shopCard.addEventListener("click", () => {
    const clonedCard = shopCard.cloneNode(true);
    clonedCard.style.width = "100%";
    clonedCard.style.marginBottom = "10px";
    clonedCard.style.cursor = "default";
    clonedCard.style.border = "1px solid #ddd";
    clonedCard.style.padding = "8px";
    clonedCard.style.borderRadius = "6px";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.cssText = `
      display:block;margin-top:8px;padding:5px 10px;
      background:#e74c3c;color:#fff;border:none;
      border-radius:4px;cursor:pointer;
    `;
    removeBtn.addEventListener("click", () => {
      clonedCard.remove();
      updateCartCount();
    });

    clonedCard.appendChild(removeBtn);
    cartItemsContainer.appendChild(clonedCard);
    updateCartCount();
  });
});
updateCartCount();






// SEARCH TOGGLE
const searchToggle = document.getElementById("searchToggle");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");

searchToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  searchBox.style.display =
    searchBox.style.display === "block" ? "none" : "block";
  searchInput.focus();
});

document.addEventListener("click", (e) => {
  if (!searchBox.contains(e.target) && !searchToggle.contains(e.target)) {
    searchBox.style.display = "none";
  }
});

//  SEARCH FUNCTIONALITY
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  document.querySelectorAll(".shop-card, .shop-card1").forEach((card) => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(query) ? "block" : "none";
  });
});


