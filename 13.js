//Mini Library Management System Create: 
// addBook(title,author) borrowBook(id) returnBook(id) showAvailableBooks() 
// Books should be stored as: 
// { 
//   id:1, 
//   title:"Atomic Habits", 
//   author:"James Clear", 
//   isBorrowed:false 
// } 
//What is this question asking? You need to manage a collection of books. 
// Tasks: 
// 1. Add new books. 
// 2. Borrow books. 
// 3. Return books. 
// 4. Display available books.

let books = [],
  id = 1;
function addBook(title, author) {
  const book = {
    id: id++,
    title,
    author,
    isBorrowed: false,
  };

  books.push(book);
  console.log(`${book.title} has been added`);
}

function borrowBook(id) {
  const book = books.find((book) => book.id === id);

  if (!book) {
    console.log("Book not found");
    return;
  }
  if (book.isBorrowed) {
    console.log("Book is already borrowed");
    return;
  }
  book.isBorrowed = true;
  console.log(`${book.title} has been borrowed`);
}
function returnBook(id) {
  const book = books.find((book) => book.id === id);

  if(!book){
    console.log("Book not found");
    return;
  }
  if(!book.isBorrowed){
    console.log("Book was not borrowed")
    return
  }

  book.isBorrowed = false;
  console.log(`${book.title} has been returned`)
}
function showAvailableBooks(){
  const availableBooks = books.filter((book)=>book.isBorrowed === false)

  if(availableBooks.length === 0){
    console.log("No books available")
    return
  }
  console.log(availableBooks)
}

addBook("Atomic Habits", "James Clear");
addBook("Deep Work", "Cal Newport");
addBook("Clean Code", "Robert C. Martin");
addBook("The Subtle Art of Not Giving a F*ck", "Mark Manson");

borrowBook(2);
showAvailableBooks()
returnBook(2);
showAvailableBooks()

