import React from 'react';
import '../styles/footer.css';

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div>
          <p>© {new Date().getFullYear()} <strong>FundSpark</strong></p>
        </div>
        <div>
          <p className="muted">Frontend demo — React + CSS</p>
        </div>
      </div>
    </footer>
  );
}
