import React, { useState } from 'react';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Bootstrap', 'React', 'HTML/CSS'];

  const projects = [
    {
      id: 1,
      title: 'ChaloChale',
      category: 'Bootstrap',
      description: 'A responsive, feature-packed travel and tourism web application designed to offer users a seamless experience when discovering destinations, exploring holiday packages, calculating custom travel itineraries in real time, and making bookings.',
      tech: ['Bootstrap', 'Javascript', 'Frontend', 'HTML', 'CSS'],
      demoLink: 'https://nidhishkuduva.github.io/ChaloChale/',
      codeLink: 'https://github.com/nidhishkuduva/ChaloChale',
      icon: 'bi-airplane',
      color: '#ffc107'
    },
    {
      id: 2,
      title: 'BiteBox',
      category: 'HTML/CSS',
      description: 'A modern food ordering and delivery web application featuring an intuitive, user-friendly interface for effortless browsing, selection, and ordering of meals from local restaurants.',
      tech: ['HTML5', 'CSS3', 'Javascript'],
      demoLink: 'https://nidhishkuduva.github.io/bitebox/',
      codeLink: 'https://github.com/nidhishkuduva/bitebox',
      icon: 'bi-cup-straw',
      color: '#dc3545'
    },
    {
      id: 3,
      title: 'EventSphere',
      category: 'Bootstrap',
      description: 'A premium, fully responsive, and modern event tracking and booking web application. It provides an intuitive and seamless experience for tech event discovery, reservation management, and attendee profile customization.',
      tech: ['Bootstrap', 'Javascript', 'Frontend', 'HTML', 'CSS'],
      demoLink: 'https://nidhishkuduva.github.io/EventSphere/',
      codeLink: 'https://github.com/nidhishkuduva/EventSphere',
      icon: 'bi-calendar-event',
      color: '#198754'
    },
    {
      id: 4,
      title: 'ResolvePoint',
      category: 'HTML/CSS',
      description: 'A clean, secure, and real-time grievance submission and tracking system designed for modern institutions (such as universities or corporate offices). It bridges the gap between administrators and users by providing absolute transparency, milestone tracking, and structured case management.',
      tech: ['HTML', 'CSS', 'Javascript'],
      demoLink: 'https://nidhishkuduva.github.io/ResolvePoint/',
      codeLink: 'https://github.com/nidhishkuduva/ResolvePoint',
      icon: 'bi-journal-check',
      color: '#0d6efd'
    },
    {
      id: 5,
      title: 'ShopKart',
      category: 'React',
      description: 'A dynamic and intuitive e-commerce platform crafted with React.js, featuring a comprehensive product catalog, seamless user authentication, real-time cart management, and a streamlined checkout process. The application demonstrates effective state management, component-based architecture, and modern frontend development practices.',
      tech: ['React', 'Fetch API', 'Bootstrap', 'Context API'],
      demoLink: 'https://example.com/demo/ShopKart',
      codeLink: 'https://github.com/example/ShopKart',
      icon: 'bi-shop',
      color: '#0dcaf0'
    },
    {
      id: 6,
      title: 'Github List',
      category: 'React',
      description: 'A modern, dynamic interface for exploring and visualizing user repositories and followers from the GitHub platform. This application demonstrates efficient API integration, interactive data presentation, and responsive UI design principles using React.js and Bootstrap.',
      tech: ['React', 'Fetch API', 'Bootstrap', 'Context API'],
      demoLink: 'https://example.com/demo/GithubList',
      codeLink: 'https://github.com/nidhishkuduva/GithubList',
      icon: 'bi-git',
      color: '#6f42c1'
    }
  ];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-5 bg-body-tertiary">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">My Projects</h2>
          <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        {/* Filter Navigation */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn px-4 py-2 ${filter === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="row g-4">
          {filteredProjects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <div className="card h-100 border shadow-sm bg-body overflow-hidden">
                {/* SVG Visual Card Header representing the project type */}
                <div 
                  className="d-flex align-items-center justify-content-center" 
                  style={{ height: '160px', backgroundColor: `${project.color}15`, borderBottom: '1px solid #dee2e6' }}
                >
                  <div className="text-center">
                    <i className={`bi ${project.icon} display-4`} style={{ color: project.color }}></i>
                    <div className="mt-2 text-muted fw-semibold small">{project.category.toUpperCase()}</div>
                  </div>
                </div>

                <div className="card-body d-flex flex-column p-4">
                  <h3 className="card-title h5 fw-bold mb-2">{project.title}</h3>
                  <p className="card-text text-secondary mb-4 small flex-grow-1">
                    {project.description}
                  </p>
                  
                  {/* Tech stack badges */}
                  <div className="d-flex flex-wrap gap-1 mb-4">
                    {project.tech.map((tag) => (
                      <span className="badge bg-secondary-subtle text-secondary-emphasis" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="d-flex gap-2 mt-auto">
                    <a 
                      href={project.demoLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-primary btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-1"
                    >
                      <i className="bi bi-box-arrow-up-right"></i> Live Demo
                    </a>
                    <a 
                      href={project.codeLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-outline-secondary btn-sm px-3 d-flex align-items-center justify-content-center"
                      title="View Code on GitHub"
                    >
                      <i className="bi bi-github"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
