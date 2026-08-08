import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-4 border-top bg-body">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0 text-secondary small">
              &copy; {currentYear} My.Portfolio. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <a href="#home" className="text-decoration-none text-primary fw-medium small d-inline-flex align-items-center gap-1">
              Back to Top <i className="bi bi-arrow-up-short fs-5"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
