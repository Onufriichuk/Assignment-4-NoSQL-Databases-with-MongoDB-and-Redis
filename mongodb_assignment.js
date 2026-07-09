// MongoDB Assignment - Online Bookstore
// Database: bookstore
// Collection: books

use bookstore;

db.books.drop();

// --------------------------------------------------
// Task 1. Data Generation: insert 30 books
// --------------------------------------------------
db.books.insertMany([
  { title: "Clean Code", author: "Robert C. Martin", category: "Programming", price: 35, in_stock: true, published_year: 2008, rating: 4.8 },
  { title: "The Clean Coder", author: "Robert C. Martin", category: "Programming", price: 32, in_stock: true, published_year: 2011, rating: 4.6 },
  { title: "Clean Architecture", author: "Robert C. Martin", category: "Programming", price: 42, in_stock: false, published_year: 2017, rating: 4.7 },
  { title: "Design Patterns", author: "Erich Gamma", category: "Programming", price: 50, in_stock: true, published_year: 1994, rating: 4.7 },
  { title: "Refactoring", author: "Martin Fowler", category: "Programming", price: 48, in_stock: true, published_year: 2018, rating: 4.8 },
  { title: "Patterns of Enterprise Application Architecture", author: "Martin Fowler", category: "Programming", price: 55, in_stock: false, published_year: 2002, rating: 4.5 },
  { title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "Programming", price: 30, in_stock: true, published_year: 2008, rating: 4.4 },
  { title: "You Don't Know JS Yet", author: "Kyle Simpson", category: "Programming", price: 38, in_stock: true, published_year: 2020, rating: 4.7 },
  { title: "Learning Python", author: "Mark Lutz", category: "Programming", price: 60, in_stock: false, published_year: 2013, rating: 4.6 },
  { title: "Fluent Python", author: "Luciano Ramalho", category: "Programming", price: 65, in_stock: true, published_year: 2022, rating: 4.9 },

  { title: "Atomic Habits", author: "James Clear", category: "Self-Development", price: 25, in_stock: true, published_year: 2018, rating: 4.8 },
  { title: "The Power of Habit", author: "Charles Duhigg", category: "Self-Development", price: 22, in_stock: true, published_year: 2012, rating: 4.5 },
  { title: "Deep Work", author: "Cal Newport", category: "Self-Development", price: 28, in_stock: false, published_year: 2016, rating: 4.7 },
  { title: "Digital Minimalism", author: "Cal Newport", category: "Self-Development", price: 27, in_stock: true, published_year: 2019, rating: 4.6 },
  { title: "Think and Grow Rich", author: "Napoleon Hill", category: "Self-Development", price: 18, in_stock: true, published_year: 1937, rating: 4.4 },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", category: "Self-Development", price: 29, in_stock: false, published_year: 1989, rating: 4.7 },
  { title: "Mindset", author: "Carol Dweck", category: "Self-Development", price: 24, in_stock: true, published_year: 2006, rating: 4.6 },

  { title: "Sapiens", author: "Yuval Noah Harari", category: "History", price: 30, in_stock: true, published_year: 2011, rating: 4.7 },
  { title: "Homo Deus", author: "Yuval Noah Harari", category: "History", price: 32, in_stock: false, published_year: 2015, rating: 4.6 },
  { title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", category: "History", price: 28, in_stock: true, published_year: 2018, rating: 4.5 },
  { title: "The Silk Roads", author: "Peter Frankopan", category: "History", price: 36, in_stock: true, published_year: 2015, rating: 4.6 },
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", price: 34, in_stock: false, published_year: 1997, rating: 4.4 },
  { title: "A Short History of Nearly Everything", author: "Bill Bryson", category: "History", price: 31, in_stock: true, published_year: 2003, rating: 4.7 },

  { title: "1984", author: "George Orwell", category: "Fiction", price: 15, in_stock: true, published_year: 1949, rating: 4.9 },
  { title: "Animal Farm", author: "George Orwell", category: "Fiction", price: 12, in_stock: true, published_year: 1945, rating: 4.7 },
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", price: 14, in_stock: false, published_year: 1925, rating: 4.4 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", price: 17, in_stock: true, published_year: 1960, rating: 4.8 },
  { title: "The Hobbit", author: "J.R.R. Tolkien", category: "Fiction", price: 20, in_stock: true, published_year: 1937, rating: 4.9 },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", category: "Fiction", price: 45, in_stock: false, published_year: 1954, rating: 4.9 },
  { title: "Dune", author: "Frank Herbert", category: "Fiction", price: 26, in_stock: true, published_year: 1965, rating: 4.8 }
]);

// Verify initial dataset
db.books.countDocuments();

// --------------------------------------------------
// Task 2. CRUD Operations
// --------------------------------------------------

// CREATE: insert 5 additional books
db.books.insertMany([
  { title: "Effective Java", author: "Joshua Bloch", category: "Programming", price: 52, in_stock: true, published_year: 2018, rating: 4.8 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Programming", price: 45, in_stock: true, published_year: 2019, rating: 4.8 },
  { title: "Python Crash Course", author: "Eric Matthes", category: "Programming", price: 44, in_stock: true, published_year: 2023, rating: 4.9 },
  { title: "Educated", author: "Tara Westover", category: "Memoir", price: 24, in_stock: true, published_year: 2018, rating: 4.7 },
  { title: "Becoming", author: "Michelle Obama", category: "Memoir", price: 28, in_stock: false, published_year: 2018, rating: 4.8 }
]);

// READ 1: all Programming books
db.books.find({ category: "Programming" });

// READ 2: books published after 2015
db.books.find({ published_year: { $gt: 2015 } });

// READ 3: books priced above $40
db.books.find({ price: { $gt: 40 } });

// READ 4: books currently in stock
db.books.find({ in_stock: true });

// READ 5: books by a specific author
db.books.find({ author: "Robert C. Martin" });

// READ 6: rating greater than 4.5
db.books.find({ rating: { $gt: 4.5 } });

// UPDATE 1: change price of a book
db.books.updateOne(
  { title: "Clean Code" },
  { $set: { price: 39 } }
);

// UPDATE 2: update stock availability
db.books.updateOne(
  { title: "Clean Architecture" },
  { $set: { in_stock: true } }
);

// UPDATE 3: increase rating of a selected book
db.books.updateOne(
  { title: "JavaScript: The Good Parts" },
  { $inc: { rating: 0.1 } }
);

// Verify updates
db.books.find({
  title: { $in: ["Clean Code", "Clean Architecture", "JavaScript: The Good Parts"] }
});

// DELETE: delete at least 2 books
db.books.deleteOne({ title: "Think and Grow Rich" });
db.books.deleteOne({ title: "The Great Gatsby" });

// Verify final document count: 30 + 5 - 2 = 33
db.books.countDocuments();

// --------------------------------------------------
// Task 3. Aggregation Framework
// --------------------------------------------------

// Aggregation 1: average book price per category
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      average_price: { $avg: "$price" }
    }
  },
  { $sort: { _id: 1 } }
]);

// Aggregation 2: number of books per category
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      book_count: { $sum: 1 }
    }
  },
  { $sort: { book_count: -1 } }
]);

// Aggregation 3: average rating per category
db.books.aggregate([
  {
    $group: {
      _id: "$category",
      average_rating: { $avg: "$rating" }
    }
  },
  { $sort: { average_rating: -1 } }
]);

// Aggregation 4: top 5 most expensive books
db.books.aggregate([
  { $sort: { price: -1 } },
  { $limit: 5 },
  {
    $project: {
      _id: 0,
      title: 1,
      author: 1,
      category: 1,
      price: 1
    }
  }
]);

// --------------------------------------------------
// Task 4. MongoDB Query Optimization
// --------------------------------------------------

// Step 1: analyze performance BEFORE index
db.books.find({
  category: "Programming",
  published_year: { $gte: 2020 }
}).explain("executionStats");

// Step 2: create compound index
db.books.createIndex({
  category: 1,
  published_year: 1
});

// Optional: list indexes
db.books.getIndexes();

// Step 3: analyze performance AFTER index
db.books.find({
  category: "Programming",
  published_year: { $gte: 2020 }
}).explain("executionStats");
