document.addEventListener("DOMContentLoaded", () => {
    let cart = [];
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartIcon = document.getElementById('cart-icon');
    const closeCart = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');

    // 1. Abrir y Cerrar Carrito
    cartIcon.addEventListener('click', () => cartSidebar.classList.add('active'));
    closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));

    // 2. Capturar clics en botones de "Comprar"
    const addButtons = document.querySelectorAll('.btn-add');
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productElement = e.target.closest('.producto');
            const info = {
                id: productElement.dataset.id,
                name: productElement.querySelector('h3').innerText,
                price: parseFloat(productElement.querySelector('.precio').dataset.valor),
                img: productElement.querySelector('img').src
            };
            addToCart(info);
        });
    });

    // 3. Función para añadir al carrito
    function addToCart(product) {
        cart.push(product);
        updateUI();
        // Feedback visual: abrir el carrito al agregar
        cartSidebar.classList.add('active');
    }

    // 4. Eliminar producto
    window.removeItem = (index) => {
        cart.splice(index, 1);
        updateUI();
    };

    // 5. Actualizar la Interfaz (UI)
    function updateUI() {
        // Limpiar contenedor
        cartItemsContainer.innerHTML = '';
        
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const itemHTML = `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toLocaleString()}</p>
                        <button class="remove-btn" onclick="removeItem(${index})">Eliminar</button>
                    </div>
                </div>
            `;
            cartItemsContainer.innerHTML += itemHTML;
        });

        // Actualizar contador y total
        cartCount.innerText = cart.length;
        cartTotal.innerText = `$${total.toLocaleString()}`;
    }
});