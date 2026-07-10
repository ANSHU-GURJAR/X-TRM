let shoppingBagData = [];
let activeCategoryState = 'all';

// Toggle Admin panel window 
function toggleAdminPanel() {
    document.getElementById('neon-dropdown-hub').classList.toggle('active-open');
}

// Toggle sliding drawer container on clicking BAG
function toggleSlidingBag() {
    document.getElementById('side-shopping-bag').classList.toggle('open-active');
}

// CTA Button anchor scroll sequence logic
function scrollToCatalog() {
    document.getElementById('filter-anchor').scrollIntoView({ behavior: 'smooth' });
}

// Size buttons selection tracking
function selectSize(buttonElement) {
    let totalSiblings = buttonElement.parentElement.querySelectorAll('button');
    totalSiblings.forEach(btn => btn.classList.remove('selected'));
    buttonElement.classList.add('selected');
}

// Live Drawer Cart Processing Flow
function updateBagDisplayLayout() {
    let container = document.getElementById('cart-items-display');
    let badgeCount = document.getElementById('cart-count');
    let totalSpan = document.getElementById('cart-total-amount');
    
    badgeCount.innerText = shoppingBagData.length;
    
    if (shoppingBagData.length === 0) {
        container.innerHTML = '<p class="empty-msg">No drops loaded inside the bag archive yet.</p>';
        totalSpan.innerText = "₹0";
        return;
    }
    
    container.innerHTML = "";
    let accumulatedBill = 0;
    
    shoppingBagData.forEach((item, index) => {
        accumulatedBill += item.price;
        
        let node = document.createElement('div');
        node.className = 'bag-item-node';
        node.innerHTML = `
            <div>
                <h4 style="font-weight:600;">${item.name}</h4>
                <span>₹${item.price.toLocaleString('en-IN')}</span>
            </div>
            <button class="bag-remove-btn" onclick="removeItemFromBagData(${index})">DELETE</button>
        `;
        container.appendChild(node);
    });
    
    totalSpan.innerText = `₹${accumulatedBill.toLocaleString('en-IN')}`;
}

function addBagData(name, price) {
    shoppingBagData.push({ name: name, price: Number(price) });
    updateBagDisplayLayout();
    document.getElementById('side-shopping-bag').classList.add('open-active'); // Open panel
}

function removeItemFromBagData(index) {
    shoppingBagData.splice(index, 1);
    updateBagDisplayLayout();
}

function instantBuy(name, price) {
    alert(`⚡ INSTANT CHECKOUT:\nProduct: ${name}\nDue: ₹${price}`);
}

function checkoutAlert() {
    if(shoppingBagData.length === 0) {
        alert("Your shopping bag drawer is completely empty.");
        return;
    }
    alert(`🔒 SECURE TERMINAL:\nExecuting sequence order process for ₹${document.getElementById('cart-total-amount').innerText}`);
}

// Live injection catalog upload engine
function executeLiveUpload() {
    let title = document.getElementById('upload-title').value.trim();
    let price = document.getElementById('upload-price').value.trim();
    let category = document.getElementById('upload-category').value;
    let imgLink = document.getElementById('upload-img').value.trim();
    
    if(title === "" || price === "") {
        alert("❌ Input missing fields.");
        return;
    }
    
    if(imgLink === "") {
        imgLink = "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600";
    }
    
    let mainCatalogGrid = document.getElementById('main-catalog-grid');
    let productCardNode = document.createElement('div');
    productCardNode.className = `product-card ${category}`;
    
    productCardNode.innerHTML = `
        <div class="img-frame">
            <span class="card-status-tag cyber-green">NEW</span>
            <img src="${imgLink}" alt="${title}">
        </div>
        <div class="product-meta">
            <h3 class="prod-title">${title}</h3>
            <p class="price">₹${Number(price).toLocaleString('en-IN')}</p>
            <div class="size-selector">
                <button onclick="selectSize(this)">S</button>
                <button class="selected" onclick="selectSize(this)">M</button>
                <button onclick="selectSize(this)">L</button>
            </div>
            <div class="card-action-row">
                <button class="neon-buy-btn" onclick="instantBuy('${title}', ${price})">BUY NOW</button>
                <button class="neon-bag-btn" onclick="addBagData('${title}', ${price})">+ BAG</button>
            </div>
        </div>
    `;
    
    mainCatalogGrid.insertBefore(productCardNode, mainCatalogGrid.firstChild);
    
    document.getElementById('upload-title').value = "";
    document.getElementById('upload-price').value = "";
    document.getElementById('upload-img').value = "";
    
    toggleAdminPanel();
    searchAndFilterEngine();
}

// Category tabs filters controller
function setCategory(category) {
    activeCategoryState = category;
    let buttons = document.querySelectorAll('.filter-flex-row .filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (window.event && window.event.target) window.event.target.classList.add('active');
    searchAndFilterEngine();
}

function searchAndFilterEngine() {
    let query = document.getElementById('search-input').value.toLowerCase();
    let cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        let title = card.querySelector('.prod-title').innerText.toLowerCase();
        let matchCategory = (activeCategoryState === 'all' || card.classList.contains(activeCategoryState));
        let matchSearchText = title.includes(query);

        card.style.display = (matchCategory && matchSearchText) ? 'block' : 'none';
    });
}

let slides = document.querySelectorAll('.slide');
let currentSlide = 0;
setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 4000);





// Function to show modal
function openQuickView(name, price, img) {
    const modal = document.getElementById('quick-view-modal');
    document.getElementById('modal-body').innerHTML = `
        <img src="${img}" style="width:100%; height:250px; object-fit:cover;">
        <h2>${name}</h2>
        <p>PRICE: ₹${price}</p>
        <p style="color:#888;">High-quality cyber streetwear, limited stock available.</p>
        <button onclick="add()">ADD TO BAG</button>
    `;
    modal.style.display = 'block';
}

function closeModal() { document.getElementById('quick-view-modal').style.display = 'none'; }

// Update render function: card click karne par modal khule
function render(data) {
    const grid = document.getElementById('grid');
    grid.innerHTML = data.map(p => `
        <div class="product-card" onclick="openQuickView('${p.name}', ${p.price}, '${p.img}')" style="cursor:pointer;">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
        </div>
    `).join('');
}

const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Mouse ki position track karne ka event listener
window.addEventListener('mousemove', function (e) {
  const posX = e.clientX;
  const posY = e.clientY;

  // Dot ko direct mouse position par set karein
  cursorDot.style.left = posX + 'px';
  cursorDot.style.top = posY + 'px';

  // Outline ko thoda delay ke saath animate karein (smooth trail ke liye)
  // hum 'translate' use kar rahe hain performance ke liye
  cursorOutline.animate({
    left: posX + 'px',
    top: posY + 'px'
  }, { duration: 500, fill: "forwards" });
});

// Hover effect logic (links aur buttons ke liye)
const interactiveElements = document.querySelectorAll('a, button, .product-card');

interactiveElements.forEach(el => {
  el.addEventListener('mouseover', () => {
    cursorDot.classList.add('cursor-dot-active');
    cursorOutline.classList.add('cursor-outline-active');
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.classList.remove('cursor-dot-active');
    cursorOutline.classList.remove('cursor-outline-active');
  });
});