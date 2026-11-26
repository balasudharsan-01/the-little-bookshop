// The book list lives here so it is easy to edit or add new titles.
const books = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    price: 14.99,
    category: "Fiction",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
    alt: "An open book in warm afternoon light"
  },
  {
    title: "The House in the Cerulean Sea",
    author: "TJ Klune",
    price: 16.50,
    category: "Fiction",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    alt: "A colorful stack of books"
  },
  {
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    price: 13.25,
    category: "Science",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85",
    alt: "A book resting open on a table"
  },
  {
    title: "The Code Book",
    author: "Simon Singh",
    price: 18.00,
    category: "Technology",
    cover: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
    alt: "A computer workstation with a laptop"
  },
  {
    title: "Educated",
    author: "Tara Westover",
    price: 15.75,
    category: "Biography",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85",
    alt: "A quiet reading nook with books"
  },
  {
    title: "The Creative Act",
    author: "Rick Rubin",
    price: 19.95,
    category: "Biography",
    cover: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=85",
    alt: "A notebook and pen on a desk"
  },
  {
    title: "The Silk Roads",
    author: "Peter Frankopan",
    price: 17.50,
    category: "History",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85",
    alt: "Tall shelves filled with books"
  },
  {
    title: "A Little History of the World",
    author: "E. H. Gombrich",
    price: 12.99,
    category: "History",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85",
    alt: "A cozy library with rows of books"
  },
  {
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    price: 11.50,
    category: "History",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85",
    alt: "Books and reading glasses on a table"
  }
];

const bookGrid = document.querySelector("#book-grid");
const searchInput = document.querySelector("#book-search");
const filterButtons = document.querySelectorAll(".filter-button");
const emptyMessage = document.querySelector("#empty-message");
const cartCount = document.querySelector("#cart-count");
let selectedCategory = "All";
let cartItems = 0;

function renderBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const matchingBooks = books.filter((book) => {
    const matchesTitle = book.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesTitle && matchesCategory;
  });

  bookGrid.innerHTML = matchingBooks.map((book) => `
    <article class="book-card">
      <div class="cover-wrap">
        <img src="${book.cover}" alt="${book.alt}" loading="lazy">
        <span class="book-category">${book.category}</span>
      </div>
      <div class="book-info">
        <h3 title="${book.title}">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <div class="book-bottom">
          <span class="book-price">$${book.price.toFixed(2)}</span>
          <button class="add-button" type="button" data-title="${book.title}">Add to cart +</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = matchingBooks.length > 0;
}

searchInput.addEventListener("input", renderBooks);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });
    renderBooks();
  });
});

bookGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add-button");
  if (!addButton) return;

  cartItems += 1;
  cartCount.textContent = cartItems;
  addButton.textContent = "Added ✓";
  window.setTimeout(() => {
    addButton.textContent = "Add to cart +";
  }, 1000);
});

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  formMessage.textContent = "Thanks for your note! We’ll be in touch soon.";
  contactForm.reset();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }
});

renderBooks();
