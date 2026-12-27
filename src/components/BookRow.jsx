
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

import BookCard from './Bookcard';
import './BookRow.css';

function BookRow({ title, books, link = '/explore' }) {
  return (
    <section className="book-row-section">

      <div className="book-row-header">
        <h2>{title}</h2>

        <Link to={link} className="see-all-link">
          See All
          <ChevronRight size={17} />
        </Link>
      </div>

      <div className="book-row-container">
        {books.map((book) => (
          <div className="book-row-item" key={book.id}>
            <BookCard book={book} />
          </div>
        ))}
      </div>

    </section>
  );
}

export default BookRow;
