import React from 'react';
import resumePdf from '../assets/Nidhish_Resume.pdf';

const Resume = () => {
  const experiences = [
    {
      topic: 'Business Intelligence',
      role: 'Team Leader',
      period: '2025 - 2026',
      description: 'Authored a comprehensive undergraduate IT research paper in partnership with a three-person academic team on a Multinominal Naive Bayes Classification using Ensemble Techniques.'
    },
    {
      topic: 'Web Development',
      role: 'Team Leader',
      period: '2024 - 2025',
      description: 'Directed development of web platforms incorporating classification algorithms, automated data processing, and structured system design.'
    }
  ];

  const education = [
    {
      degree: 'Masters in Computer Applications',
      institution: 'Mumbai University',
      period: '2026 - 2028 (Ongoing)',
      description: 'Specializing in advanced software engineering, cloud computing, full-stack web development, system architecture, and modern application frameworks.'
    },
    {
      degree: 'Bachelor of Information Technology',
      institution: 'Mumbai University',
      period: '2023 - 2026',
      description: 'Learned core software methodologies, database designs, computer networking, algorithms, and object-oriented programming.'
    }
  ];


  return (
    <section id="resume" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">My Resume</h2>
          <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        <div className="row g-5">

          <div className="col-lg-6">
            <h3 className="h4 fw-bold mb-4 d-flex align-items-center">
              <i className="bi bi-mortarboard-fill text-primary me-2"></i> Education
            </h3>

            <div className="border-start border-primary border-3 ps-4 position-relative">
              {education.map((edu, idx) => (
                <div className="mb-4 position-relative" key={idx}>
                  <span 
                    className="position-absolute bg-primary rounded-circle" 
                    style={{ width: '12px', height: '12px', left: '-31px', top: '6px' }}
                  ></span>
                  <h4 className="h5 fw-bold mb-1">{edu.degree}</h4>
                  <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap">
                    <span className="text-primary fw-medium small">{edu.institution}</span>
                    <span className="badge bg-secondary-subtle text-secondary-emphasis small">{edu.period}</span>
                  </div>
                  <p className="text-secondary small mb-0">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <h3 className="h4 fw-bold mb-4 d-flex align-items-center">
              <i className="bi bi-briefcase-fill text-primary me-2"></i> Academic Collaborations
            </h3>
            
            <div className="border-start border-primary border-3 ps-4 position-relative">
              {experiences.map((exp, idx) => (
                <div className="mb-4 position-relative" key={idx}>
                  <span 
                    className="position-absolute bg-primary rounded-circle" 
                    style={{ width: '12px', height: '12px', left: '-31px', top: '6px' }}
                  ></span>
                  <h4 className="h5 fw-bold mb-1">{exp.topic}</h4>
                  <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap">
                    <span className="text-primary fw-medium small">{exp.role}</span>
                    <span className="badge bg-secondary-subtle text-secondary-emphasis small">{exp.period}</span>
                  </div>
                  <p className="text-secondary small mb-0">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <a 
            href={resumePdf} 
            download="Nidhish_Resume.pdf" 
            className="btn btn-primary btn-lg px-5 shadow-sm d-inline-flex align-items-center gap-2"
          >
            <i className="bi bi-download"></i> Download Full Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
