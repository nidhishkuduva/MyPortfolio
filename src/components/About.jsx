import React from 'react';

const About = () => {
  const metrics = [
    { value: '300+', label: 'Hours of Coding', icon: 'bi-clock' },
    { value: '10+', label: 'Projects Completed', icon: 'bi-patch-check' },
    { value: '5+', label: 'Certifications', icon: 'bi-mortarboard' },
  ];

  return (
    <section id="about" className="py-5 bg-body-tertiary">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">About Me</h2>
          <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h3 className="h4 fw-bold mb-3">Who am I?</h3>
            <p className="text-secondary mb-3">
              I am a passionate Full-Stack Developer with a background in creating interactive, accessible, and fast web experiences. I love bridging the gap between elegant UI design and clean, robust backend logic.
            </p>
            <p className="text-secondary mb-4">
              My toolbelt includes modern libraries like React, state-management stores, Node.js REST APIs, database design, and cloud hosting solutions. I pay high attention to clean architecture, performance optimization, and responsive design systems.
            </p>
            <div className="row g-3">
              {metrics.map((metric) => (
                <div className="col-4 text-center" key={metric.label}>
                  <div className="p-3 border rounded bg-body shadow-sm">
                    <i className={`bi ${metric.icon} fs-3 text-primary mb-2 d-block`}></i>
                    <h4 className="fw-bold m-0">{metric.value}</h4>
                    <small className="text-muted d-block mt-1">{metric.label}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6 ps-lg-5">
            <div className="p-4 border rounded bg-body shadow-sm">
              <h3 className="h4 fw-bold mb-4">Personal Details</h3>
              <ul className="list-unstyled mb-0">
                <li className="mb-3 d-flex align-items-center">
                  <strong className="text-dark me-3" style={{ minWidth: '100px' }}>Name:</strong>
                  <span className="text-secondary">Nidhish Kuduva</span>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <strong className="text-dark me-3" style={{ minWidth: '100px' }}>Email:</strong>
                  <a href="mailto:nidhishkuduva@gmail.com" className="text-decoration-none">nidhishkuduva@gmail.com</a>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <strong className="text-dark me-3" style={{ minWidth: '100px' }}>Education:</strong>
                  <span className="text-secondary">Bachelor of Information Technology</span>
                </li>
                <li className="mb-3 d-flex align-items-center">
                  <strong className="text-dark me-3" style={{ minWidth: '100px' }}>Employment:</strong>
                  <span className="text-success fw-medium">Open to opportunities</span>
                </li>
                <li className="d-flex align-items-center">
                  <strong className="text-dark me-3" style={{ minWidth: '100px' }}>Location:</strong>
                  <span className="text-secondary">Mumbai, India</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
