import React from 'react';

export default function PerformanceAnalysis({ setCurrentPage }) {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold mb-3">Performance Analysis</h1>
      <p className="lead mb-4">
        Analyze your device performance, check benchmarks, and optimize your system.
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
