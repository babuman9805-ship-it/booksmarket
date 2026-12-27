
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';

import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';

import './MyLibrary.css';

function MyLibrary() {
  const { savedBooks } = useLibrary();

  return (
    <div className="my-library-page">

      <div className="library-header">
        <h1>My Library</h1>
        <p>Your personal collection of saved books.</p>
      </div>

      <div className="library-summary">
        <strong>{savedBooks.length}</strong>
        <span>Saved Books</span>
      </div>

      {savedBooks.length > 0 ? (

        <div className="library-book-grid">
          {savedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

      ) : (

        <div className="library-empty">
          <Bookmark size={42} color="#34D399" />

          <h2>Your library is empty</h2>

          <p>
            You haven't saved any books yet.
            Explore our collection and bookmark your favourites.
          </p>

          <Link to="/explore" className="library-explore-btn">
            Explore Books
          </Link>
        </div>

      )}

    </div>
  );
}

export default MyLibrary;
