import React from 'react';
import { Link } from 'react-router-dom';
import { campaigns } from '../data/campaigns';
import '../styles/home.css';

export default function Home(){
  const featured = campaigns.slice(0,2);
  return (
    <div className="home">
      <div style={{padding:6, textAlign:'center', background:'transparent', color:'var(--muted)'}}>
        Debug: Home rendering OK
      </div>
      <section className="hero">
        <div className="hero-inner">
          <h1>Fund ideas. Change lives.</h1>
          <p>Discover and support meaningful projects. Build your community with FundSpark.</p>
          <Link to="/campaigns" className="btn">Browse Campaigns</Link>
        </div>
      </section>

      <section className="featured">
        <h2>Featured Campaigns</h2>
        <div className="cards">
          {featured.map(c => (
            <div key={c.id} className="card">
              <div className="card-body">
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="card-footer">
                  <span>Raised: ₹{c.raised.toLocaleString()}</span>
                  <Link to={`/campaigns/${c.id}`} className="small-link">View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
