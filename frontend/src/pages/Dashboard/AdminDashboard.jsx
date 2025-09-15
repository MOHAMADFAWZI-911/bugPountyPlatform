import React, { useEffect, useState } from 'react';
import API from '../../services/api';

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  useEffect(() => {
    API.get('/users/admin/kyc/pending').then(r => setPending(r.data.pending)).catch(()=>{});
  }, []);
  const review = async (id, approve) => {
    await API.post('/users/admin/kyc/review', { userId: id, approve });
    setPending(pending.filter(p => p.id !== id));
  };
  return (
    <div>
      <h3>Admin Dashboard - Pending KYC</h3>
      {pending.map(p => (
        <div key={p.id} className="card mb-2">
          <div className="card-body">
            <h5>{p.email}</h5>
            <p>Name: {p.name}</p>
            <button className="btn btn-success me-2" onClick={()=>review(p.id, true)}>Approve</button>
            <button className="btn btn-danger" onClick={()=>review(p.id, false)}>Reject</button>
          </div>
        </div>
      ))}
    </div>
