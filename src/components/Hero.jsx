import React from 'react';
import profilePhoto from '../assets/Profile_Photo.png';

const Hero = () => {
  return (
    <section id="home" className="py-5 mt-5 d-flex align-items-center" style={{ minHeight: '80vh' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0 text-center text-lg-start">
            <h5 className="text-primary fw-bold text-uppercase tracking-wider mb-3">Welcome to my Portfolio</h5>
            <h1 className="display-4 fw-bold mb-3">
              Hi, I'm <span className="text-primary">Nidhish</span>
            </h1>
            <h2 className="h3 mb-4 text-muted">
              Full-Stack Developer & UI/UX Designer
            </h2>
            <p className="lead mb-4 text-secondary">
              I design and develop responsive, user-friendly, and high-performance web applications using modern technologies. Let's build something exceptional together!
            </p>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start">
              <a href="#projects" className="btn btn-primary btn-lg px-4 shadow-sm">
                View My Projects
              </a>
              <a href="#contact" className="btn btn-outline-secondary btn-lg px-4">
                Get in Touch
              </a>
            </div>
          </div>
          
          <div className="col-lg-6 text-center">
            <div className="position-relative d-inline-block">
              <div 
                className="bg-primary opacity-10 rounded-circle position-absolute"
                style={{ width: '100%', height: '100%', top: '-20px', left: '-20px', filter: 'blur(30px)', zIndex: -1 }}
              ></div>
              <img 
                src={profilePhoto} 
                className="img-fluid rounded-circle border border-primary border-4 shadow-lg mx-auto" 
                style={{ maxWidth: '340px', objectFit: 'cover', aspectRatio: '1/1' }}
                alt="Nidhish Profile"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
