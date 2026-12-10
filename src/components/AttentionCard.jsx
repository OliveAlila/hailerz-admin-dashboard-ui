import { Coins, Truck, UserRoundCheck, ChevronRight } from 'lucide-react';
import { attentionItems } from '../data/dashboardData.js';

const icons = { coins: Coins, truck: Truck, 'user-check': UserRoundCheck };

export default function AttentionCard() {
  return (
    <section className="panel attention-panel">
      <div className="panel-heading">
        <div>
          <h2>Needs attention</h2>
          <p>The queues that block a client or a creator until you act.</p>
        </div>
        <span className="all-clear-pill">ALL CLEAR</span>
      </div>
      <div className="attention-grid">
        {attentionItems.map((item) => {
          const Icon = icons[item.icon];
          return (
            <div className="attention-item" key={item.title}>
              <span className="attention-icon"><Icon size={19} /></span>
              <span className="attention-text">
                <strong>{item.title}</strong>
                <small>{item.description}</small>
              </span>
              <strong className="attention-count">{item.count}</strong>
              <ChevronRight className="attention-chevron" size={16} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
