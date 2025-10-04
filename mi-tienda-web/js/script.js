let cart = [];
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartDisplay();
  }
}
window.onload = loadCart;

function addToCart(product) {
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart)); // guarda en localStorage
  alert(`${product.name} ha sido añadido al carrito`);
  updateCartDisplay();
}


function updateCartDisplay() {
  const cartItemsDiv = document.getElementById('cart-items');
  cartItemsDiv.innerHTML = ''; // Limpiar contenido anterior
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = '<p>No tienes productos en tu carrito.</p>';
  } else {
    cart.forEach(item => {
      cartItemsDiv.innerHTML += `<p>${item.name} - $${item.price}</p>`;
    });
  }
}

function checkout() {
  if (cart.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  alert("Redirigiendo a la página de pago...");
  window.location.href = "checkout.html"; 
}

