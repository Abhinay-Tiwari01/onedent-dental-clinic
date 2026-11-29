import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button/Button';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page section-padding text-center">
      <div className="container">
        <h1 className="notfound-code">404</h1>
        <h2>Page Not Found</h2>
        <p className="mb-5">The requested page does not exist or has been moved.</p>
        <Link to="/">
          <Button>Return to Home</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
