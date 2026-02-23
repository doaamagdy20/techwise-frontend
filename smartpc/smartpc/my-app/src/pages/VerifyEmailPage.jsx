import React, { useState, useRef } from 'react';
import { Cpu, Mail, CheckCircle } from 'lucide-react';

const VerifyEmailPage = ({ setCurrentPage }) => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isVerified, setIsVerified] = useState(false);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length === 6) {
      setIsVerified(true);
      setTimeout(() => {
        setCurrentPage('dashboard');
      }, 2000);
    }
  };

  const handleResend = () => {
    alert('Verification code resent to your email!');
  };

  if (isVerified) {
    return (
      <div className="bg-success bg-opacity-10 min-vh-100 d-flex align-items-center justify-content-center py-5">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow rounded-4 p-4 text-center">
            <div className="rounded-circle bg-success bg-opacity-25 d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: '80px', height: '80px' }}>
              <CheckCircle size={48} className="text-success" />
            </div>
            <h2 className="h4 fw-bold text-success mb-3">Verified Successfully!</h2>
            <p className="text-muted mb-4">Your email has been verified. Redirecting to dashboard...</p>
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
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
            <div className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
              <Mail size={32} className="text-primary" />
            </div>
            <h2 className="h5 fw-bold mb-1">Verification</h2>
            <p className="text-muted mb-0">We have sent a verification code to your email</p>
            <p className="small text-primary mt-1">example@email.com</p>
          </div>

          {/* Code Input */}
          <div className="mb-4 text-center">
            <label className="form-label d-block mb-3">Enter 6-digit code</label>
            <div className="d-flex justify-content-center gap-2">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="form-control text-center fw-bold fs-4 border border-secondary rounded"
                  style={{ width: '3rem', height: '3rem' }}
                />
              ))}
            </div>
          </div>

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={code.join('').length !== 6}
            className="btn btn-primary w-100 fw-semibold mb-3"
          >
            Verify Email
          </button>

          {/* Resend Code */}
          <div className="text-center mb-3">
            <p className="small text-muted mb-1">Didn't receive the code?</p>
            <button
              onClick={handleResend}
              className="btn btn-link p-0 text-primary fw-semibold small"
            >
              Resend Code
            </button>
          </div>

          {/* Back to Login */}
          <div className="text-center">
            <button
              onClick={() => setCurrentPage('login')}
              className="btn btn-link p-0 text-muted small"
            >
              ← Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
