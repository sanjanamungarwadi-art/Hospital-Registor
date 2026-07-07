import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE = 'http://localhost:5000';

export default function App() {
  // State variables
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Form Initial Form Blueprint State
  const initialForm = {
    fullName: '',
    age: '',
    gender: 'Male',
    phone: '',
    disease: '',
    doctor: '',
    admissionDate: '',
    status: 'Admitted'
  };
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  // Auto Dismiss Notification Alert
  const triggerAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert({ type: '', message: '' }), 4000);
  };

  // Global Sync Fetch Patients
  const fetchPatients = async (query = '') => {
    setLoading(true);
    try {
      const url = query ? `${API_BASE}/search?name=${encodeURIComponent(query)}` : `${API_BASE}/patients`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setPatients(data);
      } else {
        triggerAlert('error', data.error || 'Failed to pull dataset.');
      }
    } catch (err) {
      triggerAlert('error', 'Unable to connect to the hospital API system server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Search Handler
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPatients(searchQuery);
  };

  // Form Submit Execution (Post & Updates)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Quick validation confirmation check
    if (!formData.fullName || !formData.age || !formData.phone || !formData.disease || !formData.doctor || !formData.admissionDate) {
      triggerAlert('error', 'Please fill out all operational registry fields.');
      return;
    }

    const method = editingId ? 'PUT' : 'POST';
    const endpoint = editingId ? `${API_BASE}/patients/${editingId}` : `${API_BASE}/patients`;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (res.ok) {
        triggerAlert('success', data.message || 'Operation successful.');
        setFormData(initialForm);
        setEditingId(null);
        fetchPatients(searchQuery);
      } else {
        triggerAlert('error', data.error || 'Submission error.');
      }
    } catch (err) {
      triggerAlert('error', 'Server error encountered during operations.');
    }
  };

  // Setup Entry Form into Edit Mode Configuration
  const handleEditSetup = (patient) => {
    setEditingId(patient.id);
    setFormData({
      fullName: patient.fullName,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      disease: patient.disease,
      doctor: patient.doctor,
      admissionDate: patient.admissionDate,
      status: patient.status
    });
  };

  // Cancel Configuration Utility
  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  // Record Entry Removal Removal Utility Request
  const handleDelete = async (id) => {
    if (!window.confirm('Confirm execution to delete selected patient record profiling data?')) return;
    try {
      const res = await fetch(`${API_BASE}/patients/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) {
        triggerAlert('success', data.message || 'Record successfully deleted.');
        fetchPatients(searchQuery);
      } else {
        triggerAlert('error', data.error || 'Failed deleting operation context info.');
      }
    } catch (err) {
      triggerAlert('error', 'Error pipeline communication network failure.');
    }
  };

  // Analytical Computing Configurations
  const totalCount = patients.length;
  const admittedCount = patients.filter(p => p.status === 'Admitted').length;
  const dischargedCount = patients.filter(p => p.status === 'Discharged').length;

  // Pagination Logical Subsections Execution
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRecords = patients.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(patients.length / itemsPerPage);

  return (
    <div>
      <header className="app-header">
        <div className="header-container">
          <div className="header-title">
            <h1>🏥 Hospital Patient Registry Portal</h1>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Metric Grid Panels Section Dashboard */}
        <section className="dashboard-grid">
          <div className="metric-card">
            <h3>Total Patient Files</h3>
            <p>{totalCount}</p>
          </div>
          <div className="metric-card admitted">
            <h3>Admitted Files</h3>
            <p>{admittedCount}</p>
          </div>
          <div className="metric-card discharged">
            <h3>Discharged Files</h3>
            <p>{dischargedCount}</p>
          </div>
        </section>

        {/* Global Notification Banner Status */}
        {alert.message && (
          <div className={`alert alert-${alert.type}`}>
            {alert.message}
          </div>
        )}

        <div className="content-grid">
          {/* Side panel Registration Registry Setup Component Form */}
          <section className="card">
            <h2>{editingId ? '✏️ Edit Patient Record Info' : '📝 Patient Admission Registry'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" className="form-control" value={formData.fullName} onChange={handleInputChange} placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input type="number" name="age" className="form-control" value={formData.age} onChange={handleInputChange} placeholder="45" required />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" className="form-control" value={formData.gender} onChange={handleInputChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleInputChange} placeholder="555-0199" required />
              </div>
              <div className="form-group">
                <label>Diagnosed Disease</label>
                <input type="text" name="disease" className="form-control" value={formData.disease} onChange={handleInputChange} placeholder="Acute Appendicitis" required />
              </div>
              <div className="form-group">
                <label>Assigned Medical Professional</label>
                <input type="text" name="doctor" className="form-control" value={formData.doctor} onChange={handleInputChange} placeholder="Dr. Smith" required />
              </div>
              <div className="form-group">
                <label>Admission Entry Date</label>
                <input type="date" name="admissionDate" className="form-control" value={formData.admissionDate} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Current Treatment Status</label>
                <select name="status" className="form-control" value={formData.status} onChange={handleInputChange}>
                  <option value="Admitted">Admitted</option>
                  <option value="Discharged">Discharged</option>
                </select>
              </div>
              <div className="btn-container">
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update Log' : 'Register Admittance'}
                </button>
                {editingId && (
                  <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>Cancel</button>
                )}
              </div>
            </form>
          </section>

          {/* Database Dataset Records Monitoring Grid Display Data */}
          <section className="card">
            <h2>📋 Configured Registry Log Datastore</h2>
            
            {/* Realtime Directory Query Filter Utility Form Engine */}
            <form onSubmit={handleSearchSubmit} className="search-box btn-container">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search database metrics tracking profiles by patient name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-secondary">Filter</button>
              {searchQuery && (
                <button type="button" className="btn btn-secondary" onClick={() => { setSearchQuery(''); fetchPatients(''); }}>Clear</button>
              )}
            </form>

            {loading ? (
              <div className="spinner-container"><div className="spinner"></div></div>
            ) : currentRecords.length === 0 ? (
              <div className="empty-state">
                <p>No operational patient logging information profiles located inside data query parameters.</p>
              </div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="patient-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Patient Details</th>
                        <th>Contact / Schedule Info</th>
                        <th>Medical Operations Log</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentRecords.map((patient) => (
                        <tr key={patient.id}>
                          <td><strong>#{patient.id}</strong></td>
                          <td>
                            <strong>{patient.fullName}</strong>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
                              Age: {patient.age} | {patient.gender}
                            </div>
                          </td>
                          <td>
                            <div>📞 {patient.phone}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>📅 {patient.admissionDate}</div>
                          </td>
                          <td>
                            <div>⚕️ {patient.disease}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>👨‍⚕️ {patient.doctor}</div>
                            <span className={`badge badge-${patient.status.toLowerCase()}`}>{patient.status}</span>
                          </td>
                          <td>
                            <div className="btn-container" style={{flexDirection: 'column', gap: '4px'}}>
                              <button className="btn btn-edit" onClick={() => handleEditSetup(patient)}>Edit</button>
                              <button className="btn btn-danger" onClick={() => handleDelete(patient.id)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls Footer Actions Module */}
                {totalPages > 1 && (
                  <div className="pagination">
                    <button 
                      className="pagination-btn" 
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                      disabled={currentPage === 1}
                    >
                      Prev
                    </button>
                    <span>Page {currentPage} of {totalPages}</span>
                    <button 
                      className="pagination-btn" 
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}