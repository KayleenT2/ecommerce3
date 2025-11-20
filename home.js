// Product list
const products = [
 { id: 1, name: "POP MART Labubu - Fall in Wild Plushie", price: 200000 },
 { id: 2, name: "POP MART ZIMOMO Labubu - I Found You Plushie", price: 1900000 },
 { id: 3, name: "POP MART Labubu - Have a Seat Plushie", price: 290000 },
 { id: 4, name: "POP MART Labubu - Exciting Macaron Plushie", price: 250000 },
 { id: 1, name: "POP MART Labubu - COCA COLA SERIES Plushie", price: 300000 },
 { id: 2, name: "POP MART Labubu - WACKY MART SERIES Plushie", price: 299999 },
 { id: 3, name: "POP MART Labubu - Big Into Energy Plushie", price: 250000 },
 { id: 4, name: "LIMITED EDITION POP MART Labubu - 24K GOLD Plsuhie", price: 10000000 },
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
