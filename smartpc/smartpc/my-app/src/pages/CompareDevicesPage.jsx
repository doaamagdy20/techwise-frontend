import React, { useState } from 'react';
import { Search, X, Check, Star } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const CompareDevicesPage = () => {
  const [selectedDevices, setSelectedDevices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const devices = [
    {
      id: 1,
      name: 'MacBook Pro 16" M3',
      brand: 'Apple',
      price: 2499,
      image: '💻',
      specs: { processor: 'Apple M3 Pro', ram: '18GB', storage: '512GB SSD' },
      rating: 4.8,
      pros: ['Excellent performance', 'Amazing display', 'Long battery life'],
      cons: ['Expensive', 'Limited ports']
    },
    {
      id: 2,
      name: 'Dell XPS 15',
      brand: 'Dell',
      price: 1899,
      image: '💻',
      specs: { processor: 'Intel Core i7-13700H', ram: '16GB', storage: '512GB SSD' },
      rating: 4.6,
      pros: ['Great display', 'Good value', 'Lightweight'],
      cons: ['Average battery', 'Can get hot']
    },
    {
      id: 3,
      name: 'ASUS ROG Strix G16',
      brand: 'ASUS',
      price: 2199,
      image: '🎮',
      specs: { processor: 'Intel Core i9-13980HX', ram: '32GB', storage: '1TB SSD' },
      rating: 4.7,
      pros: ['Gaming powerhouse', 'High refresh rate', 'RGB lighting'],
      cons: ['Heavy', 'Loud fans']
    }
  ];

  const handleSelectDevice = (device) => {
    if (selectedDevices.find(d => d.id === device.id)) {
      setSelectedDevices(selectedDevices.filter(d => d.id !== device.id));
    } else if (selectedDevices.length < 3) {
      setSelectedDevices([...selectedDevices, device]);
    }
  };

  const filteredDevices = devices.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-light min-vh-100">
      {/* Header */}
      <div className="bg-primary text-white py-5 mb-4">
        <div className="container">
          <h1 className="display-5">Compare Devices</h1>
          <p className="lead">Select up to 3 devices to compare side by side</p>
        </div>
      </div>

      <div className="container mb-5">

        {/* Search */}
        <div className="mb-4">
          <div className="input-group">
            <span className="input-group-text bg-white"><Search size={20} /></span>
            <input
              type="text"
              className="form-control"
              placeholder="Search devices by name or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <small className="text-muted">{selectedDevices.length}/3 devices selected</small>
        </div>

        {/* Selected Devices */}
        {selectedDevices.length > 0 && (
          <div className="card mb-4 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between mb-3">
                <h5>Selected for Comparison</h5>
                <button className="btn btn-sm btn-outline-danger" onClick={() => setSelectedDevices([])}>Clear All</button>
              </div>
              <div className="row">
                {selectedDevices.map(device => (
                  <div key={device.id} className="col-md-4 mb-3">
                    <div className="card border-primary bg-primary bg-opacity-10 h-100 position-relative">
                      <button
                        className="btn btn-sm btn-light position-absolute top-0 end-0 m-2"
                        onClick={() => handleSelectDevice(device)}
                      >
                        <X size={16} />
                      </button>
                      <div className="card-body text-center">
                        <div className="fs-1 mb-2">{device.image}</div>
                        <h6 className="card-title">{device.name}</h6>
                        <p className="text-primary fw-bold">${device.price}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {selectedDevices.length >= 2 && (
                <button className="btn btn-primary w-100 mt-3">Compare Selected Devices</button>
              )}
            </div>
          </div>
        )}

        {/* Devices Grid */}
        <div className="row">
          {filteredDevices.map(device => {
            const isSelected = selectedDevices.find(d => d.id === device.id);
            return (
              <div key={device.id} className="col-md-4 mb-4">
                <div
                  className={`card h-100 shadow-sm cursor-pointer ${isSelected ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                  onClick={() => handleSelectDevice(device)}
                >
                  {isSelected && (
                    <div className="position-absolute top-0 end-0 m-2">
                      <div className="bg-primary text-white rounded-circle p-1"><Check size={16} /></div>
                    </div>
                  )}
                  <div className="card-body text-center">
                    <div className="fs-1 mb-3">{device.image}</div>
                    <h6 className="card-title">{device.name}</h6>
                    <p className="text-muted">{device.brand}</p>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="fw-bold text-primary">${device.price}</span>
                      <div className="d-flex align-items-center">
                        <Star size={18} className="text-warning me-1" />
                        <span>{device.rating}</span>
                      </div>
                    </div>
                    <p className="small mb-3">• {device.specs.processor} • {device.specs.ram} RAM • {device.specs.storage}</p>
                    <button className={`btn w-100 ${isSelected ? 'btn-primary text-white' : 'btn-outline-secondary'}`}>
                      {isSelected ? 'Selected' : 'Select to Compare'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default CompareDevicesPage;
