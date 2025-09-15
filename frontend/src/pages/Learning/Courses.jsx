import React, { useEffect, useState } from 'react';
import API from '../../services/api';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  useEffect(()=> {
    API.get('/courses').then(r => setCourses(r.data.courses || []));
  }, []);
  return (
    <div>
      <h3>Learning Hub</h3>
      {courses.map(c => (
        <div key={c.id} className="card mb-2">
          <div className="card-body">
            <h5>{c.title}</h5>
            <p>{c.description}</p>
          </div>
        </div>
      ))}
    </div>
