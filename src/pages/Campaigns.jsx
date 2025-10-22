import React from 'react';
import { Link } from 'react-router-dom';
import { campaigns } from '../data/campaigns';
import '../styles/cards.css';

function Progress({raised, goal}){
  const pct = Math.min(100, Math.round((raised/goal)*100));
  return (
    <div className="progress">
      <div className="progress-bar" style={{width: pct + '%'}} />
      <div className="progress-text">{pct}%</div>
    </div>
  );
}

export default function Campaigns(){
  return (
    <div className="campaigns container">
      <h2>All Campaigns</h2>
      <div className="grid">
        {campaigns.map(c => (
          <div className="campaign-card" key={c.id}>
            <div className="thumb" />
            <div className="content">
              <h3>{c.title}</h3>
              <p className="desc">{c.description}</p>
              <Progress raised={c.raised} goal={c.goal} />
              <div className="meta">
                <span>Raised ₹{c.raised.toLocaleString()} of ₹{c.goal.toLocaleString()}</span>
                <Link to={`/campaigns/${c.id}`} className="btn-small">View</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
