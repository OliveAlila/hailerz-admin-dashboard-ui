import { UserRoundCheck, ChartNoAxesCombined, ShoppingBag, Wallet } from 'lucide-react';
import { statistics } from '../data/dashboardData.js';

const icons = {
  'user-check': UserRoundCheck,
  chart: ChartNoAxesCombined,
  'shopping-bag': ShoppingBag,
  wallet: Wallet
};

export default function StatCard({ stat }) {
  const Icon = icons[stat.icon];
  return (
    <article className="panel stat-card">
      <div className="stat-topline">
        <span className="eyebrow">{stat.title}</span>
        <span className={`stat-icon ${stat.tone}`}><Icon size={20} /></span>
      </div>
      <strong className="stat-value">{stat.value}</strong>
      <p className="stat-note">Overview of your platform activity</p>
    </article>
  );
}
