
import Hero from '../components/Hero';
import BookRow from '../components/Bookrow';
import books from '../data/book';

import './Home.css';

function Home() {
  return (
    <div className="home-page">

      <Hero />

      <div className="home-content">

        <section className="home-welcome">
          <h2>Discover Your Next Read</h2>
          <p>
            Explore stories, ideas and knowledge
            from books worth reading.
          </p>
        </section>

        <section className="home-section">
          <BookRow
            title="Trending Now"
            books={books}
          />
        </section>

        <section className="home-section">
          <BookRow
            title="Popular Books"
            books={books}
          />
        </section>

        <section className="home-section">
          <BookRow
            title="Recommended For You"
            books={books}
          />
        </section>

        <section className="home-section">
          <BookRow
            title="Recently Added"
            books={books}
          />
        </section>

      </div>
    </div>
  );
}

export default Home;
