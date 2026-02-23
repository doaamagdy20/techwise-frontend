import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, CheckCircle } from 'lucide-react';

const ContactPage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactCards = [
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'support@techwise.com',
      description: 'Send us an email anytime',
      bg: 'primary',
      text: 'white'
    },
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 5pm',
      bg: 'success',
      text: 'white'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      detail: '123 Tech Street',
      description: 'Silicon Valley, CA 94025',
      bg: 'purple',
      text: 'white'
    }
  ];

  return (
    <div className="bg-light min-vh-100">
      {/* Hero Section */}
      <section className="bg-primary text-white py-5 text-center">
        <div className="container">
          <h1 className="display-5 fw-bold">Get In Touch</h1>
          <p className="lead">Have questions or need help? We're here to assist you</p>
        </div>
      </section>

      <div className="container py-5">
        {/* Contact Info Cards */}
        <div className="row g-4 mb-5">
          {contactCards.map((card, idx) => (
            <div key={idx} className="col-md-4">
              <div className={`card h-100 shadow-sm`}>
                <div className={`card-body text-center`}>
                  <div className={`rounded-circle d-flex align-items-center justify-content-center mb-3`} 
                       style={{width: '60px', height: '60px', backgroundColor: card.bg === 'purple' ? '#6f42c1' : '', color: 'white', margin: '0 auto'}}>
                    <card.icon size={28} />
                  </div>
                  <h5 className="card-title">{card.title}</h5>
                  <p className={`card-text fw-bold text-${card.bg}`}>{card.detail}</p>
                  <p className="card-text">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* Contact Form */}
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="card-title mb-4">Send us a Message</h3>

                {isSubmitted ? (
                  <div className="text-center py-5">
                    <div className="rounded-circle bg-success d-flex align-items-center justify-content-center mb-3" style={{width:'80px', height:'80px', margin:'0 auto'}}>
                      <CheckCircle size={48} className="text-white" />
                    </div>
                    <h4 className="fw-bold">Message Sent!</h4>
                    <p>We'll get back to you as soon as possible.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Subject</label>
                      <select
                        className="form-select"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="support">Technical Support</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        rows={6}
                        placeholder="Tell us how we can help you..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2">
                      <Send size={20} /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="col-md-6">
            <div className="d-grid gap-4">
              {/* FAQ */}
              <div className="card text-center shadow-sm p-4">
                <MessageSquare size={48} className="text-primary mb-3 mx-auto" />
                <h5 className="fw-bold">Frequently Asked Questions</h5>
                <p>Find quick answers to common questions in our FAQ section.</p>
                <button className="btn btn-link" onClick={() => setCurrentPage('faq')}>Visit FAQ →</button>
              </div>

              {/* Live Chat */}
              <div className="card text-center shadow-sm p-4">
                <MessageSquare size={48} className="text-success mb-3 mx-auto" />
                <h5 className="fw-bold">Live Chat Support</h5>
                <p>Get instant help from our AI-powered chatbot or connect with a real person.</p>
                <button className="btn btn-success" onClick={() => setCurrentPage('chatbot')}>Start Chat</button>
              </div>

              {/* Business Hours */}
              <div className="card shadow-sm p-4">
                <Clock size={48} className="text-secondary mb-3 mx-auto" />
                <h5 className="fw-bold text-center mb-3">Business Hours</h5>
                <ul className="list-unstyled text-center mb-0">
                  <li>Mon-Fri: <strong>8:00 AM - 5:00 PM</strong></li>
                  <li>Saturday: <strong>9:00 AM - 2:00 PM</strong></li>
                  <li>Sunday: <strong>Closed</strong></li>
                </ul>
                <p className="text-center small text-muted mt-2">* All times are in PST</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="card shadow-sm mt-5">
          <div className="ratio ratio-16x9">
            <div className="d-flex flex-column align-items-center justify-content-center bg-secondary text-white">
              <MapPin size={64} className="mb-2" />
              <p>Map Location</p>
              <p className="small">123 Tech Street, Silicon Valley, CA 94025</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
