import React from 'react';

export default function UsedDevicesEvaluation({ setCurrentPage }) {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 fw-bold mb-3">Used Devices Evaluation</h1>
      <p className="lead mb-4">
        Evaluate your old device, get price estimates, and decide your next move.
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
