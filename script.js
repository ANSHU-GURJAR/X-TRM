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

function searchAndFilterEngine() {
    // 1. User ka search input aur current category lein
    let searchQuery = document.getElementById('search-input').value.toLowerCase();
    let productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        // Product ka title extract karein
        let title = card.querySelector('.prod-title').innerText.toLowerCase();
        
        // Category check karein (agar 'all' hai toh true, warna class match check karein)
        let matchesCategory = (activeCategoryState === 'all' || card.classList.contains(activeCategoryState));
        
        // Search match check karein
        let matchesSearch = title.includes(searchQuery);

        // Agar dono conditions true hain toh dikhayein, warna hide karein
        if (matchesCategory && matchesSearch) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function searchAndFilterEngine() {
    let searchQuery = document.getElementById('search-input').value.toLowerCase();
    let productCards = document.querySelectorAll('.product-card');
    let noResultsMsg = document.getElementById('no-results-msg');
    let visibleCount = 0;

    productCards.forEach(card => {
        let title = card.querySelector('.prod-title').innerText.toLowerCase();
        let matchesCategory = (activeCategoryState === 'all' || card.classList.contains(activeCategoryState));
        let matchesSearch = title.includes(searchQuery);

        if (matchesCategory && matchesSearch) {
            card.style.display = 'flex';
            visibleCount++; // Count badhao agar match mila
        } else {
            card.style.display = 'none';
        }
    });

    // Agar visibleCount 0 hai, toh error message dikhao
    if (visibleCount === 0) {
        noResultsMsg.style.display = 'block';
    } else {
        noResultsMsg.style.display = 'none';
    }
}







// Mobile device detect karne ke liye
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Agar mobile hai, toh cursor hata do
if (isMobile()) {
    document.querySelector('.cursor-dot').style.display = 'none';
    document.querySelector('.cursor-outline').style.display = 'none';
    document.body.style.cursor = 'auto';
}

// Modal kholne ka function
function openModal(productName) {
    document.getElementById('modal-product-name').innerText = "Item: " + productName;
    document.getElementById('quick-buy-modal').style.display = 'flex';
}

// Modal band karne ka function
function closeModal() {
    document.getElementById('quick-buy-modal').style.display = 'none';
}

// "BUY NOW" button ko update karein (HTML mein):
// <button onclick="openModal('Neon Hoodie')">BUY NOW</button>

function startCountdown(durationInSeconds) {
    let timer = durationInSeconds;
    const display = document.getElementById('countdown-timer');

    setInterval(() => {
        let hours = Math.floor(timer / 3600);
        let minutes = Math.floor((timer % 3600) / 60);
        let seconds = timer % 60;

        // Number format ko 00:00:00 jaisa banane ke liye
        display.innerText = 
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (--timer < 0) {
            display.innerText = "DROP LIVE NOW!";
            timer = 0;
        }
    }, 1000);
}

// 2 ghante 45 minute aur 12 second ka countdown shuru karein
startCountdown(9912);


function handleAddToCart(productCard, productName, productPrice) {
    // 1. Item add karein (existing logic)
    shoppingBagData.push({ name: productName, price: productPrice });
    updateBagDisplayLayout(); // Badge update hoga

    // 2. Particle Effect Trigger karein
    createParticleAnimation(productCard);
}

function createParticleAnimation(startElement) {
    const particle = document.createElement('div');
    particle.classList.add('bag-particle');
    
    // Start position (product card ka center)
    const startRect = startElement.getBoundingClientRect();
    particle.style.left = startRect.left + (startRect.width / 2) + 'px';
    particle.style.top = startRect.top + (startRect.height / 2) + 'px';
    
    // Target position (BAG icon ka center)
    const bagIcon = document.querySelector('#bag-btn'); // Apne bag button ki ID use karein
    const bagRect = bagIcon.getBoundingClientRect();
    
    // Animation ke liye CSS variables set karein
    particle.style.setProperty('--target-x', (bagRect.left - startRect.left) + 'px');
    particle.style.setProperty('--target-y', (bagRect.top - startRect.top) + 'px');
    
    // Particle ko body mein add karein
    document.body.appendChild(particle);
    
    // Animation khatam hone par particle remove karein
    particle.addEventListener('animationend', () => {
        particle.remove();
    });
}






document.addEventListener('mousemove', (e) => {
    const buttons = document.querySelectorAll('.magnetic-btn');
    
    buttons.forEach(btn => {
        const rect = btn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        
        // Cursor aur button ke beech ka distance
        const distanceX = e.clientX - btnCenterX;
        const distanceY = e.clientY - btnCenterY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
        
        // Agar cursor 100px ke range mein hai
        if (distance < 100) {
            const moveX = distanceX * 0.2; // Kitna force se move ho
            const moveY = distanceY * 0.2;
            btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
            btn.style.transform = `translate(0, 0)`;
        }
    });
});






function removeFromBag(index) {
    // 1. Array se item delete karein
    shoppingBagData.splice(index, 1);
    
    // 2. UI refresh karein (Bag ka content wapas render karein)
    updateBagDisplayLayout(); 
    
    // 3. (Optional) LocalStorage update karein agar aap save kar rahe hain
    localStorage.setItem('bagItems', JSON.stringify(shoppingBagData));
}

// updateBagDisplayLayout() function ke andar loop mein ye add karein:
items.forEach((item, index) => {
    const itemHTML = `
        <div class="bag-item">
            <span>${item.name}</span>
            <button onclick="removeFromBag(${index})">X</button>
        </div>
    `;
    // ... ise bag-container mein append karein
});