// ==========================================
// CONFIGURATION
// ==========================================
const WHATSAPP_NUMBER = "60194563372"; // Put your phone number here (include country code, no spaces or + signs)

// ==========================================
// PRODUCT DATA 
// -> Edit the text and image paths below to your liking!
// ==========================================
const GUMMY_PRODUCTS = [
    {
        id: "prod-1",
        name: "Sour Cola Gummy",
        description: "(1 box/10 packs)",
        price: 13.99,
        emoji: "🥤",
        imageSrc: "images/gummy-one.jpg" // Put your actual image file path here
    },
    {
        id: "prod-2",
        name: "Sour Yogurt Gummy",
        description: "(1 box/10 packs)",
        price: 13.99,
        emoji: "🥫",
        imageSrc: "images/gummy-two.jpg" // Put your actual image file path here
    },
    {
        id: "prod-3",
        name: "Sour Blossom Gummy",
        description: "(1 box/10 packs)",
        price: 13.99,
        emoji: "🌸",
        imageSrc: "images/gummy-three.jpg" // Put your actual image file path here
    }
];

// ==========================================
// RENDERING ENGINE
// ==========================================
function displayProducts() {
    const gridContainer = document.getElementById('product-grid');
    if (!gridContainer) return;

    gridContainer.innerHTML = '';

    GUMMY_PRODUCTS.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        // Checks if you provided an image. If the imageSrc is empty or doesn't load, it falls back to the emoji!
        const graphicHTML = product.imageSrc
            ? `<img src="${product.imageSrc}" alt="${product.name}" class="product-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
               <div class="product-img-fallback" style="display:none;">${product.emoji}</div>`
            : `<div class="product-img-fallback">${product.emoji}</div>`;

        const customMessage = `Hello! I'm visiting your website and I would love to order the ${product.name} gummy flavor.`;
        const encodedMessage = encodeURIComponent(customMessage);
        const whatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        productCard.innerHTML = `
            <div class="product-media-wrapper">
                ${graphicHTML}
            </div>
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <span class="product-price">RM${product.price.toFixed(2)}</span>
            <a href="${whatsAppUrl}" target="_blank" class="btn btn-primary whatsapp-order-btn">
                Order via WhatsApp 💬
            </a>
        `;

        gridContainer.appendChild(productCard);
    });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});