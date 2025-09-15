import React, { useEffect, useState } from 'react';
import API from '../../services/api';
import { useParams } from 'react-router-dom';

export default function ProgramDetail() {
  const { id } = useParams();
  const [program, setProgram] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    API.get('/programs').then(r => {
      const found = (r.data.programs || []).find(p => p.id.toString() === id);
      setProgram(found);
    });
  }, [id]);

  const submitReport = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/programs/${id}/report`, { programId: id, title, description, steps });
      setMessage('Report submitted (AI estimated severity: ' + res.data.report.severity + ')');
      setTitle(''); setDescription(''); setSteps('');
    } catch (err) {
      console.error(err);
      setMessage(err?.response?.data?.message || 'Error submitting');
    }
  };

  if (!program) return <div>Loading program...</div>;
  return (
    <div>
      <h3>{program.name}</h3>
      <p>{program.description}</p>

      <hr />
      <h5>Submit Report</h5>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={submitReport}>
        <div className="mb-2"><input required className="form-control" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /></div>
        <div className="mb-2"><textarea required className="form-control" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} /></div>
        <div className="mb-2"><textarea className="form-control" placeholder="Steps to reproduce" value={steps} onChange={e=>setSteps(e.target.value)} /></div>
        <button className="btn btn-primary">Submit Report</button>
      </form>
    </div>
