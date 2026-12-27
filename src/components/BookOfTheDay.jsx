
import { Link } from 'react-router-dom';
import { Star, BookOpen } from 'lucide-react';
import books from '../data/book';
import './BookOfTheDay.css';

function BookOfTheDay() {
  const featuredBook = books.find(
    (book) => book.id === 1
  );

  if (!featuredBook) return null;

  return (
    <section className="book-of-the-day">

      <div className="botd-cover">
        <img
          src={featuredBook.cover}
          alt={featuredBook.title}
        />
      </div>

      <div className="botd-content">

        <span className="botd-label">
          BOOK OF THE DAY
        </span>

        <h2>{featuredBook.title}</h2>

        <p className="botd-author">
          by {featuredBook.author}
        </p>

        <div className="botd-meta">
          <span>
            <Star size={16} fill="currentColor" />
            {featuredBook.rating}
          </span>

          <span>{featuredBook.category}</span>

          <span>
            <BookOpen size={16} />
            {featuredBook.pages} pages
          </span>
        </div>

        <p className="botd-description">
          {featuredBook.description}
        </p>

        <Link
          to={`/book/${featuredBook.id}`}
          className="botd-button"
        >
          Explore This Book
        </Link>

      </div>

    </section>
  );
}

export default BookOfTheDay;
