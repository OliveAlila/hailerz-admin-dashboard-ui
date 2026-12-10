import { CheckCircle2 } from 'lucide-react';

export default function WelcomeCard() {
  return (
    <section className="welcome-card">
      <div className="welcome-copy">
        <div className="eyebrow-row">
          <span className="eyebrow">OVERVIEW</span>
          <span className="clear-chip"><CheckCircle2 size={12} /> ALL CLEAR</span>
        </div>
        <h1>Welcome back, Administrator</h1>
        <p>Nothing is waiting on you right now. Approvals, payouts and the shop are all clear.</p>
      </div>
      <div className="welcome-actions">
        <button className="outline-button" type="button">Creators</button>
        <button className="outline-button" type="button">Payouts</button>
      </div>
    </section>
  );
}
