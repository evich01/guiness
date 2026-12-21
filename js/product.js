// Updated product.js
const products = [
    {
        name: 'Alvaro',
        image: './images/alvaro.png',
        description: 'A refreshing non-alcoholic malt beverage with a unique blend of natural fruit flavors.',
        introDate: '2008',
        rating: '4.4/5',
        abv: '0.0%',
        style: 'Malt Beverage'
    },
    {
        name: 'Guinness Foreign Extra Stout',
        image: './images/foreign_extra.PNG',
        description: 'A stronger, richer stout with a distinctive hop character, specially brewed for international markets.',
        introDate: '1801',
        rating: '4.6/5',
        abv: '7.5%',
        style: 'Foreign Extra Stout'
    },
    {
        name: 'Guinness Foreign Extra Stout Can',
        image: './images/guinness_foreign_extra_stout_can.png',
        description: 'The classic Foreign Extra Stout in a convenient can format, perfect for on-the-go enjoyment.',
        introDate: '1964',
        rating: '4.6/5',
        abv: '7.5%',
        style: 'Foreign Extra Stout'
    },
    {
        name: 'Guinness Draught',
        image: './images/draught.png',
        description: 'The classic Guinness Draught, served fresh with its signature creamy head.',
        introDate: '1959',
        rating: '4.8/5',
        abv: '4.2%',
        style: 'Irish Dry Stout'
    },
    {
        name: 'Guinness Draught Can',
        image: './images/draught_can.png',
        description: 'Experience the iconic Guinness taste in a convenient can with our patented widget technology.',
        introDate: '1988',
        rating: '4.7/5',
        abv: '4.2%',
        style: 'Irish Dry Stout'
    },
    {
        name: 'Guinness Africa Special',
        image: './images/africa_special.png',
        description: 'A unique blend crafted specifically for the African market with rich, bold flavors and herbal extracts.',
        introDate: '2005',
        rating: '4.5/5',
        abv: '5.0%',
        style: 'Special Stout'
    },
    {
        name: 'Guinness Africa Special Stout',
        image: './images/africa_special_stout.png',
        description: 'A bold stout brewed with African herbal extracts, offering a unique twist on the classic Guinness taste.',
        introDate: '2005',
        rating: '4.5/5',
        abv: '5.0%',
        style: 'Special Stout'
    },
    {
        name: 'Guinness Malta',
        image: './images/malta_guinness.png',
        description: 'A non-alcoholic malt beverage with the rich, dark color of Guinness.',
        introDate: '1980',
        rating: '4.3/5',
        abv: '0.0%',
        style: 'Malt Beverage'
    },
    {
        name: 'Odehye3 Beer',
        image: './images/odehye3_beer.png',
        description: 'A refreshing beer with a unique taste, crafted for a bold drinking experience.',
        introDate: 'Unknown',
        rating: '4.0/5',
        abv: '5.0%',
        style: 'Lager'
    }
];

const productsGrid = document.querySelector('.products-grid');

function openModal(product) {
    const modal = document.getElementById('productModal');
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    modal.querySelector('#modalProductImage').src = product.image;
    modal.querySelector('#modalProductName').textContent = product.name;
    modal.querySelector('#modalProductDescription').textContent = product.description;
    modal.querySelector('#modalProductIntroDate').textContent = product.introDate;
    modal.querySelector('#modalProductRating').textContent = product.rating;
    modal.querySelector('#modalProductABV').textContent = product.abv;
    modal.querySelector('#modalProductStyle').textContent = product.style;
    modal.style.display = 'flex';

    // Focus first element
    firstFocusable.focus();

    // Trap focus within modal
    modal.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    // Remove focus trap event listener
    modal.removeEventListener('keydown', arguments.callee);
}

products.forEach(product => {
    const productItem = document.createElement('div');
    productItem.className = 'product-item';
    productItem.innerHTML = `
        <div class="product-img">
        <img src="${product.image}" alt="${product.name}">
        </div>
        <h3>${product.name}</h3>
        <p class="description">${product.description}</p>
        <button class="cta-btn" id="learn-more-btn">Learn More</button>
    `;
    productItem.querySelector('button').addEventListener('click', () => openModal(product));
    productsGrid.appendChild(productItem);
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Esc key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Close modal with close button
document.querySelector('#productModal .close').addEventListener('click', closeModal);