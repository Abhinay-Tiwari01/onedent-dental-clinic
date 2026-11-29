import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <h1 className="not-found-code">404</h1>
          <h2 className="not-found-title">Page Not Found</h2>
          <p className="not-found-desc">The requested page does not exist or has been moved.</p>
          <Link to="/">
            <Button className="not-found-btn">Return to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;