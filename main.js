const sequelize = require('./database');
const { Author, Book } = require('./models');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к SQLite установлено.');

    await sequelize.sync({ force: true });
    console.log('Таблицы authors и books созданы.');

    // Создаём автора
    const author = await Author.create({
      name: 'Джоан Роулинг',
      country: 'Великобритания',
    });

    // Используем специальный метод createBook из связи hasMany
    await author.createBook({
      title: 'Гарри Поттер и философский камень',
      year: 1997,
      genre: 'фэнтези',
    });

    // Добавим ещё одну книгу обычным способом с указанием внешнего ключа
    await Book.create({
      title: 'Гарри Поттер и Тайная комната',
      year: 1998,
      genre: 'фэнтези',
      authorId: author.id,
    });

    // Используем специальный метод countBooks
    const booksCount = await author.countBooks();
    console.log(`Количество книг у автора ${author.name}: ${booksCount}`);

    // Жадная загрузка: автор вместе с книгами
    const authorsWithBooks = await Author.findAll({
      include: [
        {
          model: Book,
          as: 'books',
        },
      ],
    });

    console.log('\nАвторы и их книги:');
    for (const a of authorsWithBooks) {
      console.log(`${a.name} (${a.country}):`);
      for (const book of a.books) {
        console.log(`  — «${book.title}» (${book.year}, ${book.genre})`);
      }
    }

    // Обратная загрузка: книга вместе с автором
    const bookWithAuthor = await Book.findOne({
      include: [
        {
          model: Author,
          as: 'author',
        },
      ],
    });

    if (bookWithAuthor && bookWithAuthor.author) {
      console.log(
        `\nКнига «${bookWithAuthor.title}» — автор: ${bookWithAuthor.author.name}`
      );
    }
  } catch (error) {
    console.error('Ошибка при работе с БД:', error);
  } finally {
    await sequelize.close();
  }
}

main();