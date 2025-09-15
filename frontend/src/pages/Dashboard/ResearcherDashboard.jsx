import React, { useEffect, useState } from 'react';
import API from '../../services/api';

export default function ResearcherDashboard() {
  const [me, setMe] = useState(null);
  useEffect(() => {
    API.get('/users/me').then(r => setMe(r.data.user)).catch(()=>{});
  }, []);
  if (!me) return <div>Loading...</div>;
  return (
    <div>
      <h3>Welcome, {me.name || me.email}</h3>
      <p>Points: {me.points} | Badges: {me.badges?.length || 0} | KYC: {me.kycStatus}</p>
    </div>
  );
}
