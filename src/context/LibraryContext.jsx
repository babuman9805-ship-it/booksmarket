
import { createContext, useContext, useEffect, useState } from 'react';

const LibraryContext = createContext();

export function LibraryProvider({ children }) {
  const [savedBooks, setSavedBooks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bookflix-library')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
  console.log('Saved books state:', savedBooks);

  try {
    localStorage.setItem(
      'bookflix-library',
      JSON.stringify(savedBooks)
    );

    console.log(
      'Local storage after saving:',
      localStorage.getItem('bookflix-library')
    );
  } catch (error) {
    console.error('Local storage error:', error);
  }
}, [savedBooks]);

  function toggleBook(book) {
  console.log('Book received by toggleBook:', book);

  setSavedBooks((previous) => {
    console.log('Previous saved books:', previous);

    const alreadySaved = previous.some(
      (item) => item.id === book.id
    );

    if (alreadySaved) {
      return previous.filter(
        (item) => item.id !== book.id
      );
    }

    return [...previous, book];
  });
}

  return (
    <LibraryContext.Provider value={{ savedBooks, toggleBook }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);

  console.log('Library context:', context);

  return context;
}
