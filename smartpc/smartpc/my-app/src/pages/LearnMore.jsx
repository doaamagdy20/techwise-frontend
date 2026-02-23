import React from 'react';

export default function LearnMore({ setCurrentPage }) {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold mb-3">Learn More</h1>
      <p className="lead mb-4">
        Here you can add more information about your platform, features, and benefits.
      </p>
      <button
        className="btn btn-primary"
        onClick={() => setCurrentPage('home')}
      >
        ← Back to Home
      </button>
    </div>
  );
}
