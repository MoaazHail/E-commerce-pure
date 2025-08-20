// import { products } from "./products.js";
// let badge = document.querySelector(".badge");
// let buyProduct = document.querySelector(".buyProudect");
// let totalPrice = document.querySelector(".total .totalPrice");
// let total = localStorage.getItem("totalPrice") ? +(localStorage.getItem("totalPrice")) : 0;

// let addItemStorage = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];
// if (addItemStorage) {
//     addItemStorage.map((item) => {
//         drawBuyProduct(item);
//         document.getElementById(`add-btn-${item.id}`).style.display = "none";
//         document.getElementById(`remove-btn-${item.id}`).style.display = "inline-block";
//         total += +item.salePrice * +(localStorage.getItem(`quantity-${item.id}`));
//     })
//     totalPrice.innerHTML = total / 2 +" EGP";


//     if (addItemStorage.length != 0) {
//         badge.style.display = "block";
//         badge.innerHTML = addItemStorage.length;
//     }
//     else {
//         badge.style.display = "none";
//     }

// }

// export function removeFromCart(id) {
//     let itemIndex = addItemStorage.findIndex((item) => item.id === id);
//     let quantityElement = document.getElementById(`quantity-${id}`);
//     let quantity = +(quantityElement.innerHTML);

//     if (itemIndex !== -1) {
//         addItemStorage.splice(itemIndex, 1);
//         localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

//         total = 0;
//         document.getElementById(`add-btn-${id}`).style.display = "inline-block";
//         document.getElementById(`remove-btn-${id}`).style.display = "none";

//         let buyProductItem = document.getElementById(`buyProudectItem-${id}`);
//         if (buyProductItem) {
//             buyProductItem.remove();
//         }

//         addItemStorage.forEach((item) => {
//             drawBuyProduct(item);
//             total += +item.salePrice * quantity;
//             // total += +item.salePrice * +(localStorage.getItem(`quantity-${item.id}`));

//         });

//         totalPrice.innerHTML = total +" EGP";
//         localStorage.setItem("totalPrice", JSON.stringify(total));

//         if (addItemStorage.length !== 0) {
//             badge.style.display = "block";
//             badge.innerHTML = addItemStorage.length;
//         } else {
//             badge.style.display = "none";
//         }
//     }
// }
// export function addTOCartEvent(id) {  // id: 1
//     if (localStorage.getItem("userName")) {
//         console.log("user authenticated ");
//         let chosenItem = products.find((item) => item.id === id);
//         console.log(+chosenItem);
        
//         let itemIndex = addItemStorage.findIndex((item) => item.id === id);
//         if (itemIndex === -1) {
//             drawBuyProduct(chosenItem);

//             addItemStorage = [...addItemStorage, chosenItem];
//             localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

//             let quantity = localStorage.getItem(`quantity-${chosenItem.id}`) ? +(localStorage.getItem(`quantity-${chosenItem.id}`)) : 1;

//             total += (+chosenItem.salePrice) * quantity;
//             totalPrice.innerHTML = total +" EGP";
//             localStorage.setItem("totalPrice", JSON.stringify(total));

//             document.getElementById(`add-btn-${id}`).style.display = "none";
//             document.getElementById(`remove-btn-${id}`).style.display = "inline-block";

//             if (addItemStorage.length != 0) {
//                 badge.style.display = "block";
//                 badge.innerHTML = addItemStorage.length;
//             }
//         } else {
//             badge.style.display = "none";
//         }
//     } else {
//         window.location = "login.html";
//     }
// }
// export function drawBuyProduct(item) {
    // if (!document.getElementById(`buyProudectItem-${item.id}`)) {
    //     let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;

    //     buyProduct.innerHTML += `<div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
    //     <span class="col-6">${item.title}</span>
    //     <span class="col-2" id="quantity-${item.id}">${quantity}</span>
    //     <span class="text-danger mins col-2" onClick="mins(${item.id},${item.salePrice})">-</span>
    //     <span class="text-success pls col-2" onClick="pls(${item.id},${item.salePrice})">+</span>
    //   </div>`;
    // }
// }

// cart-product.js
// This module manages the cart's state, rendering, and interaction logic.

// We import the products array from a separate module to keep data and logic separate.
// import { products } from "./products.js";

// // === DOM Element References ===
// const badge = document.querySelector(".badge");
// const buyProudect = document.querySelector(".buyProudect");
// const totalPrice = document.querySelector(".total .totalPrice");
// const shoppingCartIcon = document.querySelector(".shoppingCart");
// const cartsProudect = document.querySelector(".cartsProudect");

// // === State Variables ===
// let addItemStorage = JSON.parse(localStorage.getItem("proudectInCart")) || [];
// let total = JSON.parse(localStorage.getItem("totalPrice")) || 0;

// // === Event Handlers (exported for use by other modules) ===

// /**
//  * Handles adding a product to the cart.
//  * @param {number} id The ID of the product to add.
//  */
// export function addTOCartEvent(id) {
//     if (localStorage.getItem("userName")) {
//         // Find the product and check if it's already in the cart
//         const chosenItem = products.find((item) => item.id === +id);
//         const itemIndex = addItemStorage.findIndex((item) => item.id === +id);

//         if (itemIndex === -1) {
//             // Add to cart if it's a new item
//             addItemStorage.push(chosenItem);
//             localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));
//             localStorage.setItem(`quantity-${chosenItem.id}`, 1);
            
//             // Update the UI
//             renderCart();
//             updateProductButtons(id, true);
//         }
//     } else {
//         window.location = "login.html";
//     }
// }

// /**
//  * Handles removing a product from the cart.
//  * @param {number} id The ID of the product to remove.
//  */
// export function removeFromCart(id) {
//     const itemIndex = addItemStorage.findIndex((item) => item.id === +id);
//     if (itemIndex !== -1) {
//         // Remove from the `addItemStorage` array and localStorage
//         addItemStorage.splice(itemIndex, 1);
//         localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));
//         localStorage.removeItem(`quantity-${id}`);
        
//         // Update the UI
//         renderCart();
//         updateProductButtons(id, false);
//     }
// }


// // === Helper Functions ===

// /**
//  * Renders the shopping cart items to the DOM and updates the total price and badge.
//  */
// function renderCart() {
//     buyProudect.innerHTML = ""; // Clear existing cart display
//     total = 0;

//     if (addItemStorage.length > 0) {
//         addItemStorage.forEach(item => {
//             const quantity = localStorage.getItem(`quantity-${item.id}`) ? +localStorage.getItem(`quantity-${item.id}`) : 1;
            
//             // Generate the HTML for each cart item
//             buyProudect.innerHTML += `
//                 <div id="buyProudectItem-${item.id}" class="row my-2 pr-2">
//                     <span class="col-6">${item.title}</span>
//                     <span class="col-2" id="quantity-${item.id}">${quantity}</span>
//                     <span class="text-danger mins col-2" data-id="${item.id}" data-saleprice="${item.salePrice}">-</span>
//                     <span class="text-success pls col-2" data-id="${item.id}" data-saleprice="${item.salePrice}">+</span>
//                 </div>
//             `;
//             total += +item.salePrice * quantity;
//         });

//         // Update the total price and badge
//         totalPrice.innerHTML = `${total} EGP`;
//         localStorage.setItem("totalPrice", JSON.stringify(total));
//         badge.style.display = "block";
//         badge.innerHTML = addItemStorage.length;
//     } else {
//         totalPrice.innerHTML = "0 EGP";
//         badge.style.display = "none";
//     }
// }

// /**
//  * Toggles the visibility of the Add and Remove buttons for a product.
//  * @param {number} id The product ID.
//  * @param {boolean} isInCart True to show the remove button, false to show the add button.
//  */
// function updateProductButtons(id, isInCart) {
//     const addButton = document.getElementById(`add-btn-${id}`);
//     const removeButton = document.getElementById(`remove-btn-${id}`);
//     if (addButton && removeButton) {
//         addButton.style.display = isInCart ? "none" : "inline-block";
//         removeButton.style.display = isInCart ? "inline-block" : "none";
//     }
// }

// /**
//  * Toggles the visibility of the shopping cart container.
//  */
// function openCart() {
//     if (buyProudect.innerHTML !== "") {
//         cartsProudect.style.display = cartsProudect.style.display === "block" ? "none" : "block";
//     }
// }

// /**
//  * Handles the click event for the plus and minus buttons using event delegation.
//  * @param {Event} event The click event object.
//  */
// function handleQuantityChange(event) {
//     const target = event.target;
//     const id = +target.dataset.id;
//     const quantityElement = document.getElementById(`quantity-${id}`);
//     let quantity = +quantityElement.innerHTML;

//     if (target.classList.contains('pls')) {
//         quantity++;
//     } else if (target.classList.contains('mins') && quantity > 1) {
//         quantity--;
//     } else if (target.classList.contains('mins') && quantity === 1) {
//         // Remove item from cart if quantity reaches 0
//         removeFromCart(id);
//         return;
//     }
    
//     // Update the quantity and total
//     quantityElement.innerHTML = quantity;
//     localStorage.setItem(`quantity-${id}`, quantity);
    
//     // Re-calculate the total price from scratch to ensure accuracy
//     total = addItemStorage.reduce((acc, item) => acc + (+item.salePrice * (+localStorage.getItem(`quantity-${item.id}`) || 1)), 0);
//     totalPrice.innerHTML = `${total} EGP`;
//     localStorage.setItem("totalPrice", JSON.stringify(total));
// }


// // === Favorite Item Functions ===
// // These functions manage the state and display of favorite items, which could be
// // integrated with the product rendering module.
// function checkFavorite(itemId) {
//     const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
//     return favorites.includes(itemId);
// }

// function addToFavorites(itemId) {
//     const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
//     if (!favorites.includes(itemId)) {
//         favorites.push(itemId);
//     }
//     localStorage.setItem('favorites', JSON.stringify(favorites));
// }

// function removeFromFavorites(itemId) {
//     const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
//     const index = favorites.indexOf(itemId);
//     if (index !== -1) {
//         favorites.splice(index, 1);
//     }
//     localStorage.setItem('favorites', JSON.stringify(favorites));
// }

// function addFav(id) {
//     if (localStorage.getItem("userName")) {
//         const heartIcon = document.getElementById(`fav-${id}`);
//         if (heartIcon) {
//             const isFavorite = heartIcon.classList.contains("fas");
//             if (isFavorite) {
//                 heartIcon.classList.remove("fas");
//                 heartIcon.classList.add("far");
//                 removeFromFavorites(id);
//             } else {
//                 heartIcon.classList.remove("far");
//                 heartIcon.classList.add("fas");
//                 addToFavorites(id);
//             }
//         }
//     } else {
//         window.location = "login.html";
//     }
// }


// // === Initial Setup ===
// // Attach a single event listener to the parent element for efficiency.
// // This handles all clicks on the plus and minus buttons in the cart.
// buyProudect.addEventListener('click', handleQuantityChange);

// // Attach event listener for the main shopping cart icon to toggle the cart view.
// shoppingCartIcon.addEventListener("click", openCart);

// // Initial rendering of the cart items from local storage on page load.
// renderCart();