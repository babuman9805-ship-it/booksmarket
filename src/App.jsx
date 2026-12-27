
import './App.css';
import { LibraryProvider } from './context/LibraryContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import BookDetails from './pages/BookDetails';
import MyLibrary from './pages/MyLibrary';
import Profile from './pages/Profile';
import ReadingDashboard from './pages/ReadingDashboard';

function App() {
  return (
    <BrowserRouter basename="/booksmarket">
      <LibraryProvider>
        <div className="app">
          <Navbar />

          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/book/:id" element={<BookDetails />} />
              <Route path="/library" element={<MyLibrary />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard" element={<ReadingDashboard />} />
            </Routes>
          </main>
        </div>
      </LibraryProvider>
    </BrowserRouter>
  );
}

export default App;
