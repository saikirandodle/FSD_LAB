(async function() {
    const path = location.pathname;
    if (path === '/' || path.endsWith('index.html')) {
        const res = await fetch('/api/restaurants');
        const restaurants = await res.json();
        const container = document.getElementById('restaurants');
        container.innerHTML = restaurants.map(r => `<article class="card"><img src="${r.image}" alt="${r.name}"><h3>${r.name}</h3><p>${r.description}</p><a href="/restaurant.html?id=${r.id}"><button>View Menu →</button></a></article>`).join('');
        return;
    }
    if (path.endsWith('restaurant.html')) {
        const params = new URLSearchParams(location.search);
        const id = params.get('id');
        if (!id) {
            document.getElementById('main').innerHTML = '<p>No restaurant selected.</p>';
            return;
        }
        const res = await fetch('/api/restaurants/' + id);
        if (!res.ok) {
            document.getElementById('main').innerHTML = '<p>Restaurant not found.</p>';
            return;
        }
        const restaurant = await res.json();
        document.getElementById('rest-name').textContent = restaurant.name;
        document.getElementById('rest-info').innerHTML = `<div class="card"><img src="${restaurant.image}" alt="${restaurant.name}"><h3>${restaurant.name}</h3><p>${restaurant.description}</p></div>`;
        const menuContainer = document.getElementById('menu');
        menuContainer.innerHTML = restaurant.menu.map(item => `<article class="card"><h3>${item.name}</h3><p>Price: ₹${item.price}</p><div style="display:flex;gap:8px;"><input type="number" min="0" value="0" id="qty-${item.id}" style="width:80px"/><button data-menuid="${item.id}" data-price="${item.price}">Add</button></div></article>`).join('');
        const cart = {};

        function updateCartUI() {
            const list = document.getElementById('cart-items');
            list.innerHTML = Object.values(cart).map(ci => `<li>${ci.name} × ${ci.qty} <strong>₹${ci.lineTotal}</strong></li>`).join('') || '<li>(empty)</li>';
            const total = Object.values(cart).reduce((s, i) => s + i.lineTotal, 0);
            document.getElementById('cart-total').textContent = total;
        }
        menuContainer.addEventListener('click', (ev) => {
            if (ev.target.tagName === 'BUTTON') {
                const menuId = ev.target.getAttribute('data-menuid');
                const price = Number(ev.target.getAttribute('data-price'));
                const qtyEl = document.getElementById('qty-' + menuId);
                const qty = Math.max(0, parseInt(qtyEl.value || '0', 10));
                if (qty <= 0) return alert('Choose quantity (>=1)');
                const itemMeta = restaurant.menu.find(m => m.id === menuId);
                const lineTotal = qty * price;
                cart[menuId] = {
                    menuId,
                    name: itemMeta.name,
                    qty,
                    unitPrice: price,
                    lineTotal
                };
                updateCartUI();
            }
        });
        const checkoutForm = document.getElementById('checkout-form');
        checkoutForm.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            if (!Object.keys(cart).length) return alert('Cart is empty');
            const formData = new FormData(checkoutForm);
            const payload = {
                restaurantId: restaurant.id,
                items: Object.values(cart).map(it => ({
                    menuId: it.menuId,
                    qty: it.qty
                })),
                name: formData.get('name'),
                phone: formData.get('phone'),
                address: formData.get('address')
            };
            const resp = await fetch('/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            const json = await resp.json();
            if (json && json.success) {
                location.href = '/confirmation.html?orderId=' + encodeURIComponent(json.order.orderId);
            } else {
                alert('Failed to place order: ' + (json && json.error ? json.error : 'Unknown'));
            }
        });
        updateCartUI();
        return;
    }
})();