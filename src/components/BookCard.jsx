
import { Link } from 'react-router-dom';
import { Star, Bookmark } from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';
import './BookCard.css';

function BookCard({ book }) {
  console.log('BookCard rendered:', book.title);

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

          onClick={() => {
  console.log('Bookmark clicked:', book);
  toggleBook(book);
}}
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
