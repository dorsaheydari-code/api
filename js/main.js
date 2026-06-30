async function fetchProducts() {
    const productsContainer = document.querySelector('#products');

    try {

        const response = await fetch('https://fakestoreapi.com/products');
        const res = await response.json();
        const htmlContent = res.map(product => {
            return `
                <div class="product">
                    <div class="image">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="info">
                        <p class="category">${product.category}</p>
                        <h2 class="title">${product.title}</h2>
                        <p class="description">${product.description}</p>
                    </div>
                    <div class="rating">
                        <span class="rate">${product.rating.rate}</span>
                        <span class="count">${product.rating.count}</span>
                    </div>
                    <button class="btn">Buy Now</button>
                </div>
            `;
        }).join('');

        productsContainer.insertAdjacentHTML('afterbegin', htmlContent);

    } catch (error) {
        console.error("Error:", error);
    }
}

fetchProducts();


