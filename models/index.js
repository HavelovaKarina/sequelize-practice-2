const Author = require('./Author');
const Book = require('./Book');

// Один автор имеет много книг
Author.hasMany(Book, {
  foreignKey: 'authorId',
  as: 'books',
});

// Каждая книга принадлежит одному автору
Book.belongsTo(Author, {
  foreignKey: 'authorId',
  as: 'author',
});

module.exports = { Author, Book };