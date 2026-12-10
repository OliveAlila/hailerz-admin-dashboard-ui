import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import WelcomeCard from './components/WelcomeCard.jsx';
import AttentionCard from './components/AttentionCard.jsx';
import StatCard from './components/StatCard.jsx';
import { statistics } from './data/dashboardData.js';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-column">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="dashboard-content">
          <WelcomeCard />
          <AttentionCard />
          <section className="stats-grid" aria-label="Dashboard statistics">
            {statistics.map((stat) => <StatCard stat={stat} key={stat.title} />)}
          </section>
        </main>
        <footer className="footer">Hailerz Platform © 2026</footer>
      </div>
    </div>
  );
}
