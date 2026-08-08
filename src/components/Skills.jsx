import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: 'bi-window',
      skills: [
        { name: 'HTML5 & CSS3', level: 100 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'React.js & Hooks', level: 80 },
        { name: 'Bootstrap & Responsive Design', level: 95 },
      ]
    },
    {
      title: 'Backend Development',
      icon: 'bi-cpu',
      skills: [
        { name: 'Node.js & Express.js', level: 70 },
        { name: 'REST APIs Design', level: 75 },
        { name: 'MongoDB', level: 90 },
        { name: 'PostgreSQL & SQL', level: 85 },
      ]
    },
    {
      title: 'Tools & DevOps',
      icon: 'bi-tools',
      skills: [
        { name: 'Git & GitHub Version Control', level: 95 },
        { name: 'Vite & Build Configurations', level: 75 },
        { name: 'Postman API Testing', level: 80 },
        { name: 'Vercel & Netlify Hosting', level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">My Skills</h2>
          <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        <div className="row g-4">
          {skillCategories.map((category) => (
            <div className="col-lg-4" key={category.title}>
              <div className="card h-100 border shadow-sm p-4 bg-body">
                <div className="d-flex align-items-center mb-4">
                  <span className="btn btn-primary d-flex align-items-center justify-content-center p-0 rounded-circle" style={{ width: '45px', height: '45px' }}>
                    <i className={`bi ${category.icon} fs-4`}></i>
                  </span>
                  <h3 className="h5 fw-bold mb-0 ms-3">{category.title}</h3>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill) => (
                    <div className="mb-3" key={skill.name}>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="fw-medium text-secondary">{skill.name}</span>
                        <span className="text-primary fw-semibold">{skill.level}%</span>
                      </div>
                      <div className="progress" style={{ height: '8px' }} aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100">
                        <div 
                          className="progress-bar progress-bar-striped progress-bar-animated bg-primary" 
                          role="progressbar" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
