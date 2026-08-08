import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const contactDetails = [
    { icon: 'bi-envelope-fill', title: 'Email Me', detail: 'nidhishkuduva@gmail.com', href: 'mailto:nidhishkuduva@gmail.com' },
    { icon: 'bi-geo-alt-fill', title: 'Location', detail: 'Mumbai, India', href: null },
    { icon: 'bi-telephone-fill', title: 'Call Me', detail: '+91 87799 77624', href: 'tel:+918779977624' },
  ];

  const socialLinks = [
    { icon: 'bi-github', href: 'https://github.com/nidhishkuduva', label: 'GitHub' },
    { icon: 'bi-linkedin', href: 'https://www.linkedin.com/in/nidhish-kuduva-045803278/', label: 'LinkedIn' },
    { icon: 'bi-twitter-x', href: 'https://x.com', label: 'X.com' },
  ];

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid.';
    }
    
    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) tempErrors.message = 'Message is required.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-5 bg-body-tertiary">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold">Contact Me</h2>
          <div className="bg-primary mx-auto" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="card h-100 border shadow-sm p-4 bg-body">
              <h3 className="h4 fw-bold mb-4">Get in Touch</h3>
              <p className="text-secondary mb-4">
                Have an exciting project idea, a job opportunity, or just want to say hi? Feel free to reach out using the form or through my contact info.
              </p>

              <div className="mb-4">
                {contactDetails.map((detail, idx) => (
                  <div className="d-flex align-items-center mb-3" key={idx}>
                    <span 
                      className="btn btn-outline-primary d-flex align-items-center justify-content-center p-0 rounded-circle me-3" 
                      style={{ width: '40px', height: '40px', pointerEvents: 'none' }}
                    >
                      <i className={`bi ${detail.icon}`}></i>
                    </span>
                    <div>
                      <small className="text-muted d-block">{detail.title}</small>
                      {detail.href ? (
                        <a href={detail.href} className="fw-semibold text-decoration-none text-body">
                          {detail.detail}
                        </a>
                      ) : (
                        <span className="fw-semibold text-body">{detail.detail}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="h6 fw-bold mb-3">Connect on Socials</h4>
                <div className="d-flex gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center rounded-circle"
                      style={{ width: '40px', height: '40px' }}
                      title={social.label}
                    >
                      <i className={`bi ${social.icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="card border shadow-sm p-4 bg-body">
              {submitted && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  <strong>Success!</strong> Your message has been sent. I will get back to you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="nameInput" className="form-label fw-medium text-secondary">Your Name</label>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      id="nameInput"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="emailInput" className="form-label fw-medium text-secondary">Your Email</label>
                    <input
                      type="email"
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      id="emailInput"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-12">
                    <label htmlFor="subjectInput" className="form-label fw-medium text-secondary">Subject</label>
                    <input
                      type="text"
                      className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                      id="subjectInput"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Discussion"
                    />
                    {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                  </div>

                  <div className="col-12">
                    <label htmlFor="messageInput" className="form-label fw-medium text-secondary">Message</label>
                    <textarea
                      className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                      id="messageInput"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                    ></textarea>
                    {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn btn-primary px-4 py-2 mt-2 w-100 shadow-sm">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
