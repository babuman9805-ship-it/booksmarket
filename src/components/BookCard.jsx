
import { Link } from 'react-router-dom';
import { Star, Bookmark } from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';
import './Bookcard.css';

function BookCard({ book }) {
  const { savedBooks, toggleBook } = useLibrary();

  const isSaved = savedBooks.some(
    (item) => item.id === book.id
  );

  return (
    <div className="book-card">

      <Link to={`/book/${book.id}`} className="book-cover">
        <img src={book.cover} alt={book.title} />

        <div className="book-card-overlay">
          <span>View Details</span>
        </div>
      </Link>

      <div className="book-info">

        <div className="book-title-row">
          <h3>{book.title}</h3>

          <button
            className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
            onClick={() => toggleBook(book)}
            aria-label={isSaved ? 'Remove bookmark' : 'Save book'}
            title={isSaved ? 'Remove from library' : 'Add to library'}
          >
            <Bookmark
              size={17}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <p className="book-author">{book.author}</p>

        <div className="book-card-meta">
          <span className="book-rating">
            <Star size={14} fill="currentColor" />
            {book.rating}
          </span>

          <span className="book-category">
            {book.category}
          </span>
        </div>

      </div>
    </div>
  );
}

export default BookCard;
