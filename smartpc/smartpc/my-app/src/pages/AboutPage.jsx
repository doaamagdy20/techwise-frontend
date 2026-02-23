import React from 'react';
import { Target, Eye, Award, Users, Zap, Shield, TrendingUp, Heart } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const AboutPage = ({ setCurrentPage }) => {
  return (
    <div className="bg-light min-vh-100">

      {/* Hero Section */}
      <section className="py-5 text-white" style={{ background: 'linear-gradient(to right, #0d6efd, #0b5ed7)' }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">About TechWise</h1>
          <p className="lead mx-auto" style={{ maxWidth: '720px' }}>
            Empowering users to make intelligent technology decisions through data-driven insights and personalized recommendations.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">Our Story</h2>
              <p>
                TechWise was born from a simple observation: buying technology shouldn't be overwhelming. With thousands of devices and conflicting reviews, consumers often feel lost in a sea of technical specifications.
              </p>
              <p>
                Founded in 2023, we set out to change this. Our platform combines artificial intelligence, real-world performance data, and expert analysis to provide clear, personalized recommendations.
              </p>
              <p>
                Today, we help thousands of users daily make confident technology purchases that match their needs and budget.
              </p>
            </div>
            <div className="col-md-6">
              <div className="bg-primary bg-opacity-10 rounded-3 p-5 text-center">
                <div className="display-4 fw-bold text-primary mb-2">50K+</div>
                <div className="h5 text-secondary">Happy Users</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4">
            {/* Mission */}
            <div className="col-md-6">
              <div className="bg-primary bg-opacity-10 rounded-3 p-4 text-center h-100">
                <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <Target size={32} className="text-white" />
                </div>
                <h3 className="fw-bold mb-2">Our Mission</h3>
                <p>
                  To democratize technology decision-making by providing accessible, accurate, and actionable insights that empower every user to choose the right device for their needs.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="col-md-6">
              <div className="bg-purple bg-opacity-10 rounded-3 p-4 text-center h-100">
                <div className="bg-purple rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                  <Eye size={32} className="text-white" />
                </div>
                <h3 className="fw-bold mb-2">Our Vision</h3>
                <p>
                  To become the world's most trusted technology advisory platform, where every purchase decision is backed by intelligence, transparency, and genuine care for user satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2">Our Core Values</h2>
            <p className="lead">The principles that guide everything we do</p>
          </div>
          <div className="row g-4">
            {[
              { icon: Shield, title: 'Transparency', desc: 'We believe in complete honesty about our recommendations and data sources.', color: 'primary' },
              { icon: Award, title: 'Excellence', desc: 'We strive for the highest quality in every analysis and recommendation.', color: 'success' },
              { icon: Users, title: 'User-First', desc: 'Every decision we make puts our users\' needs at the forefront.', color: 'purple' },
              { icon: Heart, title: 'Integrity', desc: 'We operate with honesty and strong moral principles in all we do.', color: 'danger' }
            ].map((value, idx) => (
              <div key={idx} className="col-md-3 text-center">
                <div className={`bg-${value.color} bg-opacity-10 rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3`} style={{ width: '80px', height: '80px' }}>
                  <value.icon size={32} className={`text-${value.color}`} />
                </div>
                <h4 className="fw-semibold">{value.title}</h4>
                <p className="text-secondary">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2">What Makes Us Different</h2>
            <p className="lead">Why thousands choose TechWise</p>
          </div>
          <div className="row g-4">
            {[
              { icon: Zap, title: 'AI-Powered Analysis', desc: 'Advanced algorithms analyze thousands of data points to give you the most accurate recommendations.' },
              { icon: Shield, title: 'Unbiased Reviews', desc: 'We don\'t accept payments from manufacturers. Our recommendations are 100% independent.' },
              { icon: TrendingUp, title: 'Real-Time Data', desc: 'Our platform updates continuously with the latest prices, reviews, and specifications.' }
            ].map((feature, idx) => (
              <div key={idx} className="col-md-4">
                <div className="bg-light rounded-3 border p-4 h-100 text-center">
                  <feature.icon size={48} className="text-primary mb-3" />
                  <h4 className="fw-semibold mb-2">{feature.title}</h4>
                  <p className="text-secondary">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2">Meet Our Team</h2>
            <p className="lead">The people behind TechWise</p>
          </div>
          <div className="row g-4">
            {[
              { name: 'Sarah Johnson', role: 'CEO & Founder', avatar: 'SJ' },
              { name: 'Michael Chen', role: 'CTO', avatar: 'MC' },
              { name: 'Emily Rodriguez', role: 'Head of AI', avatar: 'ER' },
              { name: 'David Kim', role: 'Product Lead', avatar: 'DK' }
            ].map((member, idx) => (
              <div key={idx} className="col-md-3 text-center">
                <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '120px', height: '120px', fontSize: '1.5rem' }}>
                  {member.avatar}
                </div>
                <h5 className="fw-semibold">{member.name}</h5>
                <p className="text-secondary">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-white text-center" style={{ background: 'linear-gradient(to right, #0d6efd, #0b5ed7)' }}>
        <div className="container">
          <h2 className="fw-bold mb-3">Join Our Community</h2>
          <p className="lead mb-4">Be part of thousands making smarter technology decisions</p>
          <button
            onClick={() => setCurrentPage('signup')}
            className="btn btn-light btn-lg text-primary"
          >
            Get Started Today
          </button>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
