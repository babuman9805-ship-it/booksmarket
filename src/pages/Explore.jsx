
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';

import BookCard from '../components/Bookcard';
import books from '../data/book';

import './Explore.css';

function Explore() {
    const [searchParams, setSearchParams] = useSearchParams();

    const search = searchParams.get('search') || '';

    function handleSearchChange(value) {
        const newParams = new URLSearchParams(searchParams);

        if (value.trim()) {
            newParams.set('search', value);
        } else {
            newParams.delete('search');
        }

        setSearchParams(newParams, { replace: true });
    }
    const [category, setCategory] = useState('All');
    const [sort, setSort] = useState('default');

    const categories = [
        'All',
        ...new Set(books.map((book) => book.category))
    ];

    const filteredBooks = useMemo(() => {
        let result = books.filter((book) => {
            const matchesSearch =
                book.title.toLowerCase().includes(search.toLowerCase()) ||
                book.author.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === 'All' || book.category === category;

            return matchesSearch && matchesCategory;
        });

        if (sort === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        if (sort === 'title') {
            result.sort((a, b) => a.title.localeCompare(b.title));
        }

        return result;
    }, [search, category, sort]);

    return (
        <div className="explore-page">

            <div className="explore-header">
                <h1>Explore Books</h1>
                <p>Discover your next favourite book.</p>
            </div>

            <div className="explore-controls">

                <div className="explore-search">
                    <Search className="search-icon" size={18} />

                    <input
                        type="text"
                        placeholder="Search by title or author..."
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                    />
                </div>

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item === 'All' ? 'All Categories' : item}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="default">Default Sorting</option>
                    <option value="rating">Highest Rated</option>
                    <option value="title">Alphabetical</option>
                </select>

            </div>

            <div className="explore-results-header">
                <h2>All Books</h2>
                <span>{filteredBooks.length} books found</span>
            </div>

            <div className="explore-book-grid">

                {filteredBooks.length > 0 ? (
                    filteredBooks.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))
                ) : (
                    <div className="no-books-found">
                        <h3>No books found</h3>
                        <p>Try another search or category.</p>
                    </div>
                )}

            </div>

        </div>
    );
}

export default Explore;
