import React, { useState } from 'react';
import { Cpu, Mail, ArrowLeft, CheckCircle } from 'lucide-react';

const ResetPasswordPage = ({ setCurrentPage }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow rounded-4 p-4">
            <div className="text-center">
              <div className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: 80, height: 80 }}>
                <CheckCircle size={48} className="text-success" />
              </div>
              <h2 className="h4 fw-bold mb-2">Check Your Email</h2>
              <p className="text-muted mb-2">We have sent password reset instructions to</p>
              <p className="text-primary fw-semibold mb-3">{email}</p>
              <p className="small text-muted mb-4">
                Didn't receive the email? Check your spam folder or try again.
              </p>
              <div className="d-grid gap-2">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn btn-primary"
                >
                  Try Another Email
                </button>
                <button
                  onClick={() => setCurrentPage('login')}
                  className="btn btn-outline-secondary"
                >
                  Back to Login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow rounded-4 p-4">
          {/* Logo & Title */}
          <div className="text-center mb-4">
            <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
              <Cpu className="text-primary" size={40} />
              <span className="h3 fw-bold mb-0">TECHWISE</span>
            </div>
            <h2 className="h4 fw-bold mb-2">Reset Password</h2>
            <p className="text-muted mb-0">
              Enter your email and we'll send you instructions to reset your password
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mb-3">
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0">
                  <Mail size={20} className="text-muted" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="form-control border-start-0"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 fw-semibold shadow-sm">
              Send Reset Link
            </button>
          </form>

          {/* Back to Login */}
          <div className="text-center mt-3">
            <button
              onClick={() => setCurrentPage('login')}
              className="btn btn-link text-decoration-none text-muted d-flex align-items-center justify-content-center gap-1 mx-auto"
            >
              <ArrowLeft size={16} />
              <span>Back to Login</span>
            </button>
          </div>
        </div>

        {/* Additional Help */}
        <div className="text-center mt-3">
          <p className="small text-muted">
            Need help?{' '}
            <button
              onClick={() => setCurrentPage('contact')}
              className="btn btn-link p-0 text-primary fw-semibold"
            >
              Contact Support
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
