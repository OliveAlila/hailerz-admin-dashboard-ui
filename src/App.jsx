import React, { useState } from 'react';

// Static sample data keeps this project focused on UI replication.
const navigation = [
  { title: 'OVERVIEW', items: [['▦', 'Dashboard']] },
  { title: 'LEADS', items: [['⌘', 'Partnerships']] },
  { title: 'COMMERCE', items: [['🛒', 'Shop Orders'], ['▣', 'Finance']] },
  { title: 'PEOPLE', items: [['♙', 'Talent Profiles']] },
  { title: 'ENGAGEMENT', items: [['♜', 'Challenges'], ['▦', 'Events'], ['◉', 'Hub'], ['▤', 'Academy']] }
];
const attentionItems = [
  { icon: '◎', title: 'Payouts to settle', description: 'Creator earnings ready to release', count: 0 },
  { icon: '▣', title: 'Shop orders to fulfil', description: 'Paid orders still in the warehouse', count: 0 },
  { icon: '♙', title: 'Creator profiles', description: 'New profiles waiting on a decision', count: 0 }
];
const statistics = [
  { title: 'APPROVED CREATORS', value: '0', icon: '♙', tone: 'mint' },
  { title: 'PENDING APPROVALS', value: '0', icon: '♜', tone: 'yellow' },
  { title: 'TOTAL SHOP ORDERS', value: '0', icon: '▣', tone: 'blue' },
  { title: 'TOTAL PAYOUTS', value: 'KSh 0', icon: '▤', tone: 'purple' }
];

function Logo() {
  return <div className="brand"><span className="brand-mark">W</span><span>Hailerz</span></div>;
}
function Sidebar({ open, onClose }) {
  return <>
    {open && <button className="backdrop" onClick={onClose} aria-label="Close menu" />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <Logo />
      <nav>
        {navigation.map(group => <section className="nav-group" key={group.title}>
          <h2>{group.title}</h2>
          {group.items.map(([icon, label]) => <button key={label} className={`nav-item ${label === 'Dashboard' ? 'active' : ''}`} onClick={onClose} type="button">
            <span className="nav-icon">{icon}</span>{label}
          </button>)}
        </section>)}
      </nav>
    </aside>
  </>;
}
function Topbar({ onMenuClick }) {
  return <header className="topbar">
    <button className="icon-button menu-button" onClick={onMenuClick} aria-label="Open menu">☷</button>
    <div className="topbar-actions">
      <span className="role-chip">◎ Admin · admin</span>
      <button className="icon-button" aria-label="Search">⌕</button>
      <button className="icon-button" aria-label="Notifications">♧</button>
      <button className="profile-button" type="button"><span className="avatar">A</span><span className="profile-name">Administrator</span><span>⌄</span></button>
    </div>
  </header>;
}
function WelcomeCard() {
  return <section className="welcome-card">
    <div>
      <div className="eyebrow-row"><span className="eyebrow">OVERVIEW</span><span className="clear-chip">✓ ALL CLEAR</span></div>
      <h1>Welcome back, Administrator</h1>
      <p>Nothing is waiting on you right now. Approvals, payouts and the shop are all clear.</p>
    </div>
    <div className="welcome-actions"><button className="outline-button" type="button">Creators</button><button className="outline-button" type="button">Payouts</button></div>
  </section>;
}
function AttentionCard() {
  return <section className="panel attention-panel">
    <div className="panel-heading">
      <div><h2>Needs attention</h2><p>The queues that block a client or a creator until you act.</p></div>
      <span className="all-clear-pill">ALL CLEAR</span>
    </div>
    <div className="attention-grid">
      {attentionItems.map(item => <div className="attention-item" key={item.title}>
        <span className="attention-icon">{item.icon}</span>
        <span className="attention-text"><strong>{item.title}</strong><small>{item.description}</small></span>
        <strong className="attention-count">{item.count}</strong><span className="chevron">›</span>
      </div>)}
    </div>
  </section>;
}
function StatCard({ stat }) {
  return <article className="panel stat-card">
    <div className="stat-topline"><span className="eyebrow">{stat.title}</span><span className={`stat-icon ${stat.tone}`}>{stat.icon}</span></div>
    <strong className="stat-value">{stat.value}</strong>
    <p className="stat-note">Overview of your platform activity</p>
  </article>;
}
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return <div className="app-shell">
    <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    <div className="main-column">
      <Topbar onMenuClick={() => setSidebarOpen(true)} />
      <main className="dashboard-content">
        <WelcomeCard />
        <AttentionCard />
        <section className="stats-grid" aria-label="Dashboard statistics">
          {statistics.map(stat => <StatCard key={stat.title} stat={stat} />)}
        </section>
      </main>
      <footer className="footer">Hailerz Platform © 2026</footer>
    </div>
  </div>;
}