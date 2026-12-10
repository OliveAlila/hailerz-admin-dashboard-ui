import {
  LayoutDashboard, Network, ShoppingCart, Wallet, Users, Trophy,
  CalendarDays, MessageCircle, BookOpen
} from 'lucide-react';
import Logo from './Logo.jsx';
import { navigationGroups } from '../data/dashboardData.js';

const icons = {
  layout: LayoutDashboard,
  network: Network,
  cart: ShoppingCart,
  wallet: Wallet,
  users: Users,
  trophy: Trophy,
  calendar: CalendarDays,
  message: MessageCircle,
  book: BookOpen
};

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <Logo />
        <nav className="side-navigation" aria-label="Main navigation">
          {navigationGroups.map((group) => (
            <section className="nav-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.items.map((item) => {
                const Icon = icons[item.icon];
                return (
                  <button
                    className={`nav-item ${item.active ? 'active' : ''}`}
                    key={item.label}
                    type="button"
                    onClick={onClose}
                  >
                    <Icon size={19} strokeWidth={2.2} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </section>
          ))}
        </nav>
      </aside>
    </>
  );
}
