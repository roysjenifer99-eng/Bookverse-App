// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Books data
const books = [
    { id: 1,
      title: "Daughter of Men",
      price: 249, category: "Fiction",
      image: "../assets/daughterofmen.jpg" 
    },
    { id: 2,
      title: "Dream Beyond",
      price: 0, category: "Motivation",
      image: "../assets/dreambeyond.jpg" 
    },
    { id: 3,
     title: "Family Love",
     price: 399,
     category: "Fiction",
     image: "../assets/famillove.jpg" 
    },
    { id: 4,
     title: "The Secret Garden",
     price: 299,
     category: "Kids",
     image: "../assets/thesecretgarden.jpg" 
    },
    { id: 5,
     title: "Guardian Angel",
     price: 349, category: "Kids",
     image: "../assets/guardianangel.jpg" 
    },
    { id: 6,
    title: "Love Forever",
    price: 399,
    category: "Fiction",
    image: "../assets/loveforever.jpg" 
   }
];

// Display books
function displayBooks(bookArray) {
    const booklist = document.getElementById("booklist");

    if (!booklist) return;

    booklist.innerHTML = "";

    bookArray.forEach(book => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.price === 0 ? "Free" : "₹" + book.price}</p>

            ${book.price === 0 
                ? `<button onclick="openReader(${book.id}, true)">Read</button>` 
                : `<button onclick="openReader(${book.id}, false)">Premium</button>`}

            <button onclick="addToCart(${book.id})">Add To Cart</button>
        `;

        booklist.appendChild(card);
    });
}

// Filter books
function filterBooks(category) {
    if (category === "All") {
        displayBooks(books);
    } else {
        const filtered = books.filter(book => book.category === category);
        displayBooks(filtered);
    }
}

// Add to cart
function addToCart(id) {
    const selectedBook = books.find(book => book.id === id);

    if (!selectedBook) return;

    cart.push(selectedBook);
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(selectedBook.title + " added to cart 🛒");
}

// Update cart count
function updateCartCount() {
    const cartcount = document.getElementById("cartcount");
    if (cartcount) {
        cartcount.innerText = cart.length;
    }
}

// Open reader
function openReader(id, isFree) {
    if (isFree) {
        window.location.href = "../html/reader.html?id=" + id;
    } else {
        alert("This is a premium book 🔒");
    }
}

// Open cart page
function openCart() {
    window.location.href = "../html/cart.html";
}

// On page load
document.addEventListener("DOMContentLoaded", function () {
    displayBooks(books);
    updateCartCount();
});