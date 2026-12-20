# Практическая работа №1.2 — Связи таблиц в Sequelize

Консольное приложение на Node.js с Sequelize и SQLite, демонстрирующее связь «один-ко-многим» (1:N).

## Предметная область
Вариант A: Авторы (`Author`) и книги (`Book`).
Один автор может написать много книг, каждая книга принадлежит одному автору.

## Модели и поля
- `Author`: `name` (STRING, not null), `country` (STRING)
- `Book`: `title` (STRING, not null), `year` (INTEGER), `genre` (STRING)

## Ассоциации
- `Author.hasMany(Book, { foreignKey: 'authorId', as: 'books' })`
- `Book.belongsTo(Author, { foreignKey: 'authorId', as: 'author' })`

В таблице `books` автоматически создаётся внешний ключ `authorId`.

## Что демонстрирует скрипт
- Синхронизацию таблиц через `sequelize.sync({ force: true })`
- Создание автора и связанных книг через `author.createBook()`
- Подсчёт количества книг через `author.countBooks()`
- Жадную загрузку `include` с псевдонимами `as: 'books'` и `as: 'author'`
- Закрытие соединения в блоке `finally`

## Запуск
1. Установить зависимости:
   npm install
2. Запустить скрипт:
   node main.js