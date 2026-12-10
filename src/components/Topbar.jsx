import { Bell, Search, PanelLeft, ChevronDown } from 'lucide-react';

export default function Topbar({ onMenuClick }) {
  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenuClick} aria-label="Open navigation">
        <PanelLeft size={20} />
      </button>
      <div className="topbar-actions">
        <span className="role-chip">◎ &nbsp;Admin · admin</span>
        <button className="icon-button" aria-label="Search"><Search size={20} /></button>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={20} /></button>
        <button className="profile-button" type="button">
          <span className="avatar">A</span>
          <span className="profile-name">Administrator</span>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}
