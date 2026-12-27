import BookOfTheDay from '../components/BookOfTheDay';
import CategorySection from '../components/CategorySection';
import Hero from '../components/Hero';
import BookRow from '../components/Bookrow';
import books from '../data/book';
import ContinueReading from '../components/ContinueReading';
import './Home.css';

function Home() {
    const topRatedBooks = [...books]
        .sort((a, b) => b.rating - a.rating);

    const editorsPicks = books.filter((book) =>
        [1, 3, 5, 8].includes(book.id)
    );  

   
    const trendingBooks = books.filter((book) =>
        Array.from({ length: 12 }, (_, i) => i + 1).includes(book.id)
    );

    const popularBooks = books.filter((book) =>
        Array.from({ length: 12 }, (_, i) => i + 13).includes(book.id)
    );

    const recommendedBooks = books.filter((book) =>
        Array.from({ length: 12 }, (_, i) => i + 25).includes(book.id)
    );
    return (
        <div className="home-page">

            <Hero />

            <div className="home-content">

                <section className="home-section">
                    <BookOfTheDay />
                </section>

                <section className="home-section">

                    <CategorySection />
                </section>
                <section className="home-section">
                    <ContinueReading />
                </section>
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
                        books={trendingBooks}
                    />
                </section>

                <section className="home-section">
                    <BookRow
                        title="Popular Books"
                        books={popularBooks}
                    />
                </section>

                <section className="home-section">
                    <BookRow
                        title="Recommended For You"
                        books={recommendedBooks}
                    />
                </section>

                <section className="home-section">
                    <BookRow
                        title="Top Rated Books"
                        books={topRatedBooks}
                    />
                </section>

                <section className="home-section">
                    <BookRow
                        title="Editor's Picks"
                        books={editorsPicks}
                    />
                </section>

            </div>
        </div>
    );
}

export default Home;
