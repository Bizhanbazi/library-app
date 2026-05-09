const myLibrary = [];


function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}


Book.prototype.toggleRead = function () {
  this.read = !this.read;
};


const booksContainer = document.getElementById("books-container");
const newBookBtn = document.getElementById("new-book-btn");
const bookForm = document.getElementById("book-form");


newBookBtn.addEventListener("click", () => {
  bookForm.classList.toggle("hidden");
});


bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);

  bookForm.reset();
  bookForm.classList.add("hidden");
});


function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);

  myLibrary.push(newBook);

  displayBooks(); 
}


function displayBooks() {
  booksContainer.innerHTML = "";

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    const title = document.createElement("h2");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement("p");
    pages.textContent = `${book.pages} pages`;

    const read = document.createElement("p");
    read.textContent = book.read ? "Read ✅" : "Not Read ❌";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    removeBtn.classList.add("remove-btn");

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.classList.add("toggle-btn");

   
    removeBtn.addEventListener("click", () => {
      removeBook(book.id);
    });

    
    toggleBtn.addEventListener("click", () => {
      book.toggleRead();
      displayBooks();
    });

    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(read);
    card.appendChild(removeBtn);
    card.appendChild(toggleBtn);

    booksContainer.appendChild(card);
  });
}


function removeBook(id) {
  const index = myLibrary.findIndex((book) => book.id === id);

  if (index !== -1) {
    myLibrary.splice(index, 1);
  }

  displayBooks();
}


addBookToLibrary("Harry Potter", "J.K Rowling", 300, true);
addBookToLibrary("The Hobbit", "Tolkien", 250, false);