
import {
  BookOpen,
  Clock,
  Target,
  TrendingUp,
  Flame,
  CheckCircle,
  CalendarDays
} from 'lucide-react';

import './ReadingDashboard.css';

function ReadingDashboard() {
  const weeklyActivity = [
    { day: 'Mon', pages: 20 },
    { day: 'Tue', pages: 35 },
    { day: 'Wed', pages: 15 },
    { day: 'Thu', pages: 50 },
    { day: 'Fri', pages: 30 },
    { day: 'Sat', pages: 65 },
    { day: 'Sun', pages: 40 }
  ];

  const maxPages = Math.max(...weeklyActivity.map(day => day.pages));

  return (
    <div className="reading-dashboard">

      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h1>Reading Dashboard</h1>
          <p>Track your reading journey and celebrate your progress.</p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={18} />
          December 2026
        </div>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-stats">

        <div className="dashboard-stat-card">
          <div className="stat-icon"><BookOpen /></div>
          <p>Books Read</p>
          <h2>12</h2>
          <span>+3 this month</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon"><Clock /></div>
          <p>Reading Hours</p>
          <h2>48</h2>
          <span>+8 this month</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon"><Target /></div>
          <p>Reading Goal</p>
          <h2>12 / 20</h2>
          <span>60% completed</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon"><Flame /></div>
          <p>Reading Streak</p>
          <h2>7 Days</h2>
          <span>Keep it going!</span>
        </div>

      </div>

      {/* READING GOAL */}
      <section className="dashboard-section goal-section">

        <div className="section-heading">
          <div>
            <h2>Annual Reading Goal</h2>
            <p>Your progress towards your yearly target.</p>
          </div>
          <Target size={25} />
        </div>

        <div className="goal-progress-info">
          <h3>12 <span>/ 20 Books</span></h3>
          <strong>60%</strong>
        </div>

        <div className="goal-progress-bar">
          <div className="goal-progress-fill"></div>
        </div>

        <p className="goal-message">
          You're doing great! Just 8 more books to reach your goal.
        </p>

      </section>

      {/* WEEKLY ACTIVITY */}
      <section className="dashboard-section activity-section">

        <div className="section-heading">
          <div>
            <h2>Weekly Reading Activity</h2>
            <p>Pages read throughout this week.</p>
          </div>
          <TrendingUp size={25} />
        </div>

        <div className="activity-chart">

          {weeklyActivity.map((day) => (
            <div className="activity-column" key={day.day}>

              <span className="activity-value">
                {day.pages}
              </span>

              <div className="activity-bar-container">
                <div
                  className="activity-bar"
                  style={{
                    height: `${(day.pages / maxPages) * 100}%`
                  }}
                ></div>
              </div>

              <span className="activity-day">
                {day.day}
              </span>

            </div>
          ))}

        </div>

        <p className="activity-total">
          Total pages read: <strong>255 pages</strong>
        </p>

      </section>

      {/* CURRENTLY READING */}
      <section className="dashboard-section current-reading">

        <div className="section-heading">
          <div>
            <h2>Currently Reading</h2>
            <p>Books you're working through.</p>
          </div>
          <BookOpen size={25} />
        </div>

        <div className="reading-book">

          <img
            src="https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
            alt="Atomic Habits"
          />

          <div className="reading-book-info">
            <h3>Atomic Habits</h3>
            <p>James Clear</p>

            <div className="reading-progress-info">
              <span>192 / 320 pages</span>
              <strong>60%</strong>
            </div>

            <div className="reading-progress-bar">
              <div className="reading-progress-fill"></div>
            </div>

          </div>

          <span className="reading-status">
            Reading
          </span>

        </div>

      </section>

      {/* RECENTLY COMPLETED */}
      <section className="dashboard-section completed-section">

        <div className="section-heading">
          <div>
            <h2>Recently Completed</h2>
            <p>Books you've finished reading.</p>
          </div>
          <CheckCircle size={25} />
        </div>

        <div className="completed-book">

          <img
            src="https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
            alt="The Psychology of Money"
          />

          <div>
            <h3>The Psychology of Money</h3>
            <p>Morgan Housel</p>
            <span>Completed December 18, 2026</span>
          </div>

          <CheckCircle size={22} className="completed-icon" />

        </div>

      </section>

    </div>
  );
}

export default ReadingDashboard;
