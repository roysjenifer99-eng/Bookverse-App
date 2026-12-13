// Get Book ID from URL
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

// Find the selected book
const book = books.find(b => b.id == bookId);

// Get container
const container = document.getElementById("bookDetails");

// Display book details
if (book) {

    let buttonHTML = "";

    // Free books
    if (book.price === 0) {
        buttonHTML = `
            <button onclick="addToCart(${book.id})">Add to Cart</button>
            <button onclick="readBook(${book.id})">Read Now</button>
        `;
    }
    // Paid books
    else {
        buttonHTML = `
            <button onclick="addToCart(${book.id})">Add to Cart</button>
            <button disabled>Purchase Required</button>
        `;
    }

    container.innerHTML = `
        <div class="book-card">
            <img src="${book.image}" alt="${book.title}">
            <h2>${book.title}</h2>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Price:</strong> ${book.price === 0 ? "Free" : "₹" + book.price}</p>

            ${buttonHTML}
        </div>
    `;

} else {

    container.innerHTML = `
        <h2>Book Not Found</h2>
        <p>The selected book is not available.</p>
    `;
}

// Read Book
function readBook(id) {
    window.location.href = `reader.html?id=${id}`;
}