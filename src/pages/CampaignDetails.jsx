import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { campaigns } from '../data/campaigns';
import '../styles/details.css';

export default function CampaignDetails(){
  const { id } = useParams();
  const item = campaigns.find(c => c.id === Number(id));
  if(!item) return <div className="container"><p>Campaign not found.</p></div>;

  const pct = Math.min(100, Math.round((item.raised / item.goal) * 100));

  return (
    <div className="details container">
      <div className="header">
        <h2>{item.title}</h2>
        <p className="muted">{item.daysLeft} days left</p>
      </div>
      <div className="body">
        <div className="left">
          <div className="image-placeholder" />
        </div>
        <div className="right">
          <p>{item.description}</p>
          <div className="stats">
            <div>Raised: ₹{item.raised.toLocaleString()}</div>
            <div>Goal: ₹{item.goal.toLocaleString()}</div>
            <div>Progress: {pct}%</div>
          </div>
          <div className="actions">
            <button className="btn">Back this project</button>
            <Link to="/campaigns" className="link">All campaigns</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
