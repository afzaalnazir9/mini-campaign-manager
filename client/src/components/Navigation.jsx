import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="mb-8">
      <div className="flex gap-4">
        <Link to="/" className={`btn ${location.pathname === '/' ? 'btn-primary' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Campaigns</Link>
        <Link to="/create" className={`btn ${location.pathname === '/create' ? 'btn-primary' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>Create Campaign</Link>
      </div>
    </nav>
  );
};

export default Navigation;
