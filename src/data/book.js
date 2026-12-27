
const books = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Help',
    rating: 4.8,
    pages: 320,
    year: 2018,
    cover: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',
    description: 'A practical guide to building good habits, breaking bad ones, and making small improvements that lead to remarkable results.'
  },
  {
    id: 2,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    rating: 4.7,
    pages: 256,
    year: 2020,
    cover: 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg',
    description: 'An exploration of how people think about money, make financial decisions, and approach wealth, risk, and happiness.'
  },
  {
    id: 3,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Productivity',
    rating: 4.6,
    pages: 304,
    year: 2016,
    cover: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg',
    description: 'A guide to developing focused work habits and producing meaningful results in a world full of distractions.'
  },
  {
    id: 4,
    title: 'Ikigai',
    author: 'Héctor García',
    category: 'Lifestyle',
    rating: 4.5,
    pages: 208,
    year: 2016,
    cover: 'https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg',
    description: 'An introduction to the Japanese concept of ikigai and ideas about purpose, longevity, and a meaningful life.'
  },

  {
    id: 5,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    rating: 4.7,
    pages: 208,
    year: 1988,
    cover: 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg',
    description: 'A young shepherd travels in search of treasure and discovers the importance of following his dreams.'
  },
  {
    id: 6,
    title: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    category: 'Finance',
    rating: 4.6,
    pages: 336,
    year: 1997,
    cover: 'https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg',
    description: 'A book about financial education, investing, assets, and developing a different mindset about money.'
  },
  {
    id: 7,
    title: 'The 7 Habits of Highly Effective People',
    author: 'Stephen R. Covey',
    category: 'Self Help',
    rating: 4.7,
    pages: 381,
    year: 1989,
    cover: 'https://covers.openlibrary.org/b/isbn/9781982137274-L.jpg',
    description: 'Seven principles for personal growth, effective relationships, and achieving meaningful goals.'
  },
  {
    id: 8,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'History',
    rating: 4.6,
    pages: 464,
    year: 2011,
    cover: 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg',
    description: 'An exploration of human history, from early humans to the modern world.'
  },
  {
    id: 9,
    title: "Can't Hurt Me",
    author: 'David Goggins',
    category: 'Biography',
    rating: 4.7,
    pages: 364,
    year: 2018,
    cover: 'https://covers.openlibrary.org/b/isbn/9781544512280-L.jpg',
    description: 'David Goggins shares his life story and lessons on discipline, resilience, and mental toughness.'
  },
  {
    id: 10,
    title: 'The Power of Now',
    author: 'Eckhart Tolle',
    category: 'Spirituality',
    rating: 4.5,
    pages: 236,
    year: 1997,
    cover: 'https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg',
    description: 'A guide to understanding the present moment and developing greater awareness.'
  },
  {
    id: 11,
    title: 'How to Win Friends and Influence People',
    author: 'Dale Carnegie',
    category: 'Self Help',
    rating: 4.6,
    pages: 288,
    year: 1936,
    cover: 'https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg',
    description: 'Practical advice on communication, building relationships, and interacting effectively with people.'
  },
  {
    id: 12,
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    category: 'Finance',
    rating: 4.5,
    pages: 320,
    year: 1937,
    cover: 'https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg',
    description: 'A classic book exploring goal-setting, persistence, and the mindset behind achievement.'
  },
  {
    id: 13,
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    category: 'Self Help',
    rating: 4.5,
    pages: 224,
    year: 2016,
    cover: 'https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg',
    description: 'A counterintuitive approach to living a better life by focusing on what truly matters.'
},
{
    id: 14,
    title: "Man's Search for Meaning",
    author: 'Viktor E. Frankl',
    category: 'Psychology',
    rating: 4.8,
    pages: 184,
    year: 1946,
    cover: 'https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg',
    description: 'A powerful account of finding meaning and purpose even in the most difficult circumstances.'
},
{
    id: 15,
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    category: 'Psychology',
    rating: 4.6,
    pages: 499,
    year: 2011,
    cover: 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg',
    description: 'An exploration of the two systems that shape how humans think, judge, and make decisions.'
},
{
    id: 16,
    title: 'The Kite Runner',
    author: 'Khaled Hosseini',
    category: 'Fiction',
    rating: 4.7,
    pages: 371,
    year: 2003,
    cover: 'https://covers.openlibrary.org/b/isbn/9781594631931-L.jpg',
    description: 'A moving story of friendship, betrayal, redemption, and the lasting bonds of childhood.'
},
{
    id: 17,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    category: 'Fiction',
    rating: 4.8,
    pages: 336,
    year: 1960,
    cover: 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg',
    description: 'A classic novel exploring justice, morality, compassion, and childhood in the American South.'
},
{
    id: 18,
    title: 'The Intelligent Investor',
    author: 'Benjamin Graham',
    category: 'Finance',
    rating: 4.7,
    pages: 640,
    year: 1949,
    cover: 'https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg',
    description: 'A foundational guide to value investing, risk management, and long-term financial decisions.'
},
{
    id: 19,
    title: 'The Four Agreements',
    author: 'Don Miguel Ruiz',
    category: 'Self Help',
    rating: 4.6,
    pages: 160,
    year: 1997,
    cover: 'https://covers.openlibrary.org/b/isbn/9781878424310-L.jpg',
    description: 'Four practical principles for personal freedom, better relationships, and a more peaceful life.'
},
{
    id: 20,
    title: 'The Lean Startup',
    author: 'Eric Ries',
    category: 'Business',
    rating: 4.5,
    pages: 336,
    year: 2011,
    cover: 'https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg',
    description: 'A practical framework for building businesses through experimentation, feedback, and continuous improvement.'
},
{
    id: 21,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: 'Fiction',
    rating: 4.6,
    pages: 304,
    year: 2020,
    cover: 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg',
    description: 'A woman explores alternate versions of her life and discovers the value of the choices she has made.'
},
{
    id: 22,
    title: 'Educated',
    author: 'Tara Westover',
    category: 'Biography',
    rating: 4.7,
    pages: 352,
    year: 2018,
    cover: 'https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg',
    description: 'A memoir about a young woman who escapes an isolated upbringing and discovers the transformative power of education.'
},
{
    id: 23,
    title: 'The Book Thief',
    author: 'Markus Zusak',
    category: 'Fiction',
    rating: 4.7,
    pages: 584,
    year: 2005,
    cover: 'https://covers.openlibrary.org/b/isbn/9780375842207-L.jpg',
    description: 'A moving story of a young girl who finds comfort in books during the horrors of World War II.'
},
{
    id: 24,
    title: 'The 5 AM Club',
    author: 'Robin Sharma',
    category: 'Productivity',
    rating: 4.4,
    pages: 336,
    year: 2018,
    cover: 'https://covers.openlibrary.org/b/isbn/9781443456623-L.jpg',
    description: 'A guide to using early mornings to improve productivity, creativity, and personal growth.'
},
{
    id: 25,
    title: 'Start with Why',
    author: 'Simon Sinek',
    category: 'Business',
    rating: 4.6,
    pages: 256,
    year: 2009,
    cover: 'https://covers.openlibrary.org/b/isbn/9781591846444-L.jpg',
    description: 'Explores how great leaders inspire action by communicating their purpose and beliefs.'
},
{
    id: 26,
    title: 'The Art of War',
    author: 'Sun Tzu',
    category: 'History',
    rating: 4.5,
    pages: 273,
    year: -500,
    cover: 'https://covers.openlibrary.org/b/isbn/9781590302255-L.jpg',
    description: 'An ancient Chinese military treatise about strategy, planning, leadership, and conflict.'
},
{
    id: 27,
    title: 'Grit',
    author: 'Angela Duckworth',
    category: 'Psychology',
    rating: 4.5,
    pages: 352,
    year: 2016,
    cover: 'https://covers.openlibrary.org/b/isbn/9781501111105-L.jpg',
    description: 'Examines how passion and perseverance contribute to achievement and long-term success.'
},
{
    id: 28,
    title: 'The Secret',
    author: 'Rhonda Byrne',
    category: 'Self Help',
    rating: 4.3,
    pages: 198,
    year: 2006,
    cover: 'https://covers.openlibrary.org/b/isbn/9781582701707-L.jpg',
    description: 'Presents ideas about positive thinking, visualization, and the law of attraction.'
},
{
    id: 29,
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    category: 'Fiction',
    rating: 4.6,
    pages: 336,
    year: 2019,
    cover: 'https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg',
    description: 'A psychological thriller about a woman who stops speaking after a shocking act of violence.'
},
{
    id: 30,
    title: 'The Compound Effect',
    author: 'Darren Hardy',
    category: 'Self Help',
    rating: 4.5,
    pages: 176,
    year: 2010,
    cover: 'https://covers.openlibrary.org/b/isbn/9781593157241-L.jpg',
    description: 'Explains how small, consistent actions can create significant results over time.'
},
{
    id: 31,
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    category: 'Mystery',
    rating: 4.6,
    pages: 489,
    year: 2003,
    cover: 'https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg',
    description: 'A gripping mystery involving secret societies, ancient symbols, and a search for hidden truths.'
},
{
    id: 32,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    rating: 4.5,
    pages: 180,
    year: 1925,
    cover: 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg',
    description: 'A classic novel exploring wealth, ambition, love, and the American Dream.'
},
{
    id: 33,
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    category: 'Science',
    rating: 4.7,
    pages: 256,
    year: 1988,
    cover: 'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg',
    description: 'An accessible exploration of the universe, black holes, time, and the origins of existence.'
},
{
    id: 34,
    title: 'The Power of Habit',
    author: 'Charles Duhigg',
    category: 'Psychology',
    rating: 4.6,
    pages: 371,
    year: 2012,
    cover: 'https://covers.openlibrary.org/b/isbn/9780812981605-L.jpg',
    description: 'Explores the science behind habits and how understanding them can transform our lives and organizations.'
},
{
    id: 35,
    title: 'Born a Crime',
    author: 'Trevor Noah',
    category: 'Biography',
    rating: 4.8,
    pages: 304,
    year: 2016,
    cover: 'https://covers.openlibrary.org/b/isbn/9780399588174-L.jpg',
    description: 'A moving and humorous memoir about growing up in South Africa during and after apartheid.'
},
{
    id: 36,
    title: 'The Old Man and the Sea',
    author: 'Ernest Hemingway',
    category: 'Fiction',
    rating: 4.4,
    pages: 127,
    year: 1952,
    cover: 'https://covers.openlibrary.org/b/isbn/9780684801223-L.jpg',
    description: 'A powerful story of an aging fisherman’s struggle against a giant marlin and the forces of nature.'
}

];

export default books;
