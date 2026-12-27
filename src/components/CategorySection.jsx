
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Wallet,
  Heart,
  Landmark,
  Lightbulb
} from 'lucide-react';

import './CategorySection.css';

const categories = [
  { name: 'Fiction', icon: BookOpen },
  { name: 'Self Help', icon: Lightbulb },
  { name: 'Finance', icon: Wallet },
  { name: 'Psychology', icon: Brain },
  { name: 'History', icon: Landmark },
  { name: 'Lifestyle', icon: Heart }
];

function CategorySection() {
  return (
    <section className="category-section">

      <div className="category-heading">
        <h2>Browse by Category</h2>
        <p>Explore books based on your interests.</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              to={`/explore?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <Icon size={28} />
              <h3>{category.name}</h3>
            </Link>
          );
        })}
      </div>

    </section>
  );
}

export default CategorySection;
