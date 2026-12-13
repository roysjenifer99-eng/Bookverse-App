const bookContent = document.getElementById("bookContent");
const bookTitle = document.getElementById("bookTitle");

let currentPage = 0;
let pages = [];

// Get book id from URL
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

// Story Data
const stories = {
  "2": `Once upon a time, in a quiet village, there lived a young girl named Elara.
She loved books more than anything else in the world.
Every morning, she would sit under the old banyan tree and read for hours.
One day, she discovered a mysterious glowing book.
The moment she opened it, the world around her began to change.
The wind whispered secrets.
The trees started moving slowly.
And suddenly, she was no longer in her village.
She had entered the world inside the book.
There were floating islands, talking animals, and magical rivers.
She met a fox who could speak like humans.
"You are the chosen reader," the fox said.
Elara was confused but excited.
She walked through golden forests.
She crossed crystal bridges.
She faced dark caves filled with shadows.
But she never gave up.
Because every page she turned made her stronger.
Finally, she reached the last chapter.
There was a mirror in front of her.
And in that mirror... she saw herself.
A brave, fearless version.
She smiled, closed the book, and returned to her world.
From that day on... she didn't just read stories.
She lived them.`
};

// Load Story
if (stories[bookId]) {
  const book = books.find(b => b.id == bookId);

if (book) {
    bookTitle.innerText = book.title;
} else {
    bookTitle.innerText = "Reading Book";
}
  pages = stories[bookId].split(". ");
  currentPage = 0;
  loadPage();
} else {
  bookTitle.innerText = "Book Not Found";
  bookContent.innerText = "Preview not available for this book.";
}

// Display Current Page
function loadPage() {
  bookContent.innerText = pages[currentPage] || "";
}

// Next Page
function nextPage() {
  if (currentPage < pages.length - 1) {
    currentPage++;
    loadPage();
  } else {
    alert("You have reached the last page.");
  }
}

// Previous Page
function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    loadPage();
  } else {
    alert("This is the first page.");
  }
}

// Increase Font Size
function increaseFont() {
  let size = window.getComputedStyle(bookContent).fontSize;
  let newSize = parseFloat(size) + 2;
  bookContent.style.fontSize = newSize + "px";
}

// Decrease Font Size
function decreaseFont() {
  let size = window.getComputedStyle(bookContent).fontSize;
  let newSize = parseFloat(size) - 2;

  if (newSize >= 12) {
    bookContent.style.fontSize = newSize + "px";
  }
}

// Toggle Reading Mode
function toggleReadingMode() {
  document.body.classList.toggle("reader-dark");
}