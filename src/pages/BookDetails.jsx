
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';

import books from '../data/book';
import './BookDetails.css';

function BookDetails() {
  const { id } = useParams();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  if (!book) {
    return (
      <div className="details-not-found">
        <h2>Book Not Found</h2>
        <Link to="/explore">Return to Explore</Link>
      </div>
    );
  }

  return (
    <div className="book-details-page">

      <Link to="/explore" className="details-back">
        <ArrowLeft size={18} />
        Back to Explore
      </Link>

      <div className="details-container">

        <div className="details-cover">
          <img src={book.cover} alt={book.title} />
        </div>

        <div className="details-info">

          <span className="details-category">
            {book.category}
          </span>

          <h1>{book.title}</h1>

          <p className="details-author">
            By {book.author}
          </p>

          <div className="details-rating">
            <Star size={18} fill="currentColor" />
            {book.rating}
            <span>Book rating</span>
          </div>

          <div className="details-meta">

            <div className="details-meta-item">
              <span>Pages</span>
              <strong>{book.pages}</strong>
            </div>

            <div className="details-meta-item">
              <span>Published</span>
              <strong>{book.year}</strong>
            </div>

            <div className="details-meta-item">
              <span>Category</span>
              <strong>{book.category}</strong>
            </div>

          </div>

          <div className="details-description">
            <h2>About This Book</h2>
            <p>{book.description}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default BookDetails;
