import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { Link } from 'react-router-dom';

export default function ProgramsList() {
  const [programs, setPrograms] = useState([]);
  useEffect(() => {
    API.get('/programs').then(r => setPrograms(r.data.programs));
  }, []);
  return (
    <div>
      <h3>Programs</h3>
      <Link to="/programs/create" className="btn btn-sm btn-success mb-2">Create Program</Link>
      <div className="list-group">
        {programs.map(p => (
          <Link to={`/programs/${p.id}`} key={p.id} className="list-group-item list-group-item-action">
            <h5>{p.name}</h5>
            <p>{p.description}</p>
          </Link>
        ))}
      </div>
    </div>
