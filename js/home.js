const quotes = [
    "📖 A reader lives a thousand lives before he dies.",
    "✨ Books are a uniquely portable magic.",
    "🚀 Today a reader, tomorrow a leader."
];

let quoteIndex = 0;
const heroQuote = document.getElementById("heroQuote");

if (heroQuote) {
    setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        heroQuote.textContent = quotes[quoteIndex];
    }, 3000);
}

const featuredContainer = document.getElementById("featuredBooks");

if (featuredContainer && typeof books !== "undefined") {
    const featuredBooks = books.slice(0, 4);

    featuredBooks.forEach(book => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.innerHTML = `
        <img src="${book.image}" alt="${book.title}">
        <h3>${book.title}</h3>
        <p>${book.price === 0 ? "Free" : "₹" + book.price}</p>
        <a href="books.html" class="view-btn">View Book</a>
        `;

        featuredContainer.appendChild(card);
    });
}

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        const value = this.value.toLowerCase();

        const bookCards = document.querySelectorAll(".book-card");

        bookCards.forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();

            if (title.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}