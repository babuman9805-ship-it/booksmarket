
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import books from '../data/book';
import './ContinueReading.css';

const readingList = [
  { bookId: 1, pagesRead: 180 },
  { bookId: 3, pagesRead: 105 },
  { bookId: 4, pagesRead: 150 }
];

function ContinueReading() {
  const currentBooks = readingList
    .map((item) => {
      const book = books.find(
        (book) => book.id === item.bookId
      );

      if (!book) return null;

      const progress = Math.min(
        100,
        Math.round((item.pagesRead / book.pages) * 100)
      );

      return {
        ...book,
        pagesRead: item.pagesRead,
        progress
      };
    })
    .filter(Boolean);

  return (
    <section className="continue-reading">

      <div className="continue-reading-heading">
        <div>
          <h2>Continue Reading</h2>
          <p>Pick up where you left off.</p>
        </div>

        <BookOpen size={24} />
      </div>

      <div className="reading-list">

        {currentBooks.map((book) => (
          <div className="reading-card" key={book.id}>

            <img
              src={book.cover}
              alt={book.title}
            />

            <div className="reading-card-info">

              <h3>{book.title}</h3>
              <p>{book.author}</p>

              <div className="reading-progress-text">
                <span>{book.progress}% completed</span>
                <span>
                  {book.pagesRead}/{book.pages} pages
                </span>
              </div>

              <div className="reading-progress-bar">
                <div
                  className="reading-progress-fill"
                  style={{ width: `${book.progress}%` }}
                />
              </div>

              <Link
                to={`/book/${book.id}`}
                className="continue-reading-btn"
              >
                Continue Reading
              </Link>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default ContinueReading;
