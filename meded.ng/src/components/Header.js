import React from 'react';

function Header() {
  return (
    <header style={{ padding: '1rem 0', background: 'white', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0d6efd' }}>MedEd.ng</div>
        <div>☰</div>
      </div>
    </header>
  );
}

export default Header;