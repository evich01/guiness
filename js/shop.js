// js/shop.js
// Import products data from product.js
const products = window.products || [
    {
        id: 1,
        name: 'Guinness Pint Glass',
        image: './images/guiness_glass.png',
        price: '$12.99',
        description: 'A premium pint glass featuring the iconic Guinness harp logo.'
    },
    {
        id: 2,
        name: 'Guinness Foreign Extra Stout',
        image: './images/foreign_extra.PNG',
        price: '$6.99',
        description: 'The classic Guinness Foreign Extra Stout with rich, bold flavor.'
    },
    {
        id: 3,
        name: 'Guinness Draught Can',
        image: './images/draught_can.png',
        price: '$5.99',
        description: 'Smooth, creamy Guinness Draught in a convenient can format.'
    },
    {
        id: 4,
        name: 'Guinness Baseball Cap',
        image: './images/guinness_cap.png',
        price: '$19.99',
        description: 'Stylish cap for Guinness enthusiasts.'
    },
    {
        id: 5,
        name: 'Africa Special Stout',
        image: './images/africa_special_stout.png',
        price: '$6.99',
        description: 'A unique stout crafted specially for the African market.'
    },
    {
        id: 6,
        name: 'Malta Guinness',
        image: './images/malta_guinness.png',
        price: '$4.99',
        description: 'Non-alcoholic malt beverage with the signature Guinness taste.'
    },
    {
        id: 7,
        name: 'Guinness Foreign Extra Stout Can',
        image: './images/guinness_foreign_extra_stout_can.png',
        price: '$6.99',
        description: 'The beloved Foreign Extra Stout in a convenient can format.'
    },
    {
        id: 8,
        name: 'Guinness Draught Bottle',
        image: './images/draught.png',
        price: '$5.99',
        description: 'The classic Guinness Draught in its iconic bottle form.'
    }
];

// Function to create product elements and add them to the grid
function renderProducts() {
    const productGrid = document.getElementById('product-grid');
    
    products.forEach((product, index) => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.dataset.productId = index + 1;
        
        productItem.innerHTML = `
            <img src="${product.image}" 
                alt="${product.description}"
                loading="lazy">
                <div class="details">
            <h3>${product.name}</h3>
            <p>${product.abv}</p>
            <button class="learn-more">View Details</button>
            </div>
        `;
        
        productItem.querySelector('.learn-more').addEventListener('click', () => openModal(index + 1));
        productGrid.appendChild(productItem);
    });
}

function openModal(productId) {
    const product = products.find((p, index) => index + 1 === productId);
    const modal = document.getElementById('product-modal');
    const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    modal.querySelector('.modal-image').src = product.image;
    modal.querySelector('.modal-title').textContent = product.name;
    modal.querySelector('.modal-price').textContent = `ABV: ${product.abv}`;
    modal.querySelector('.modal-description').textContent = product.description;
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
    const modal = document.getElementById('product-modal');
    modal.style.display = 'none';
    // Remove focus trap event listener
    modal.removeEventListener('keydown', arguments.callee);
}

// Initialize the product grid when the page loads
document.addEventListener('DOMContentLoaded', renderProducts);

document.querySelectorAll('.product-item button').forEach(button => {
    button.addEventListener('click', () => {
        const productId = parseInt(button.parentElement.dataset.productId);
        openModal(productId);
    });
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('product-modal');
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

document.querySelector('#product-modal .close').addEventListener('click', closeModal);