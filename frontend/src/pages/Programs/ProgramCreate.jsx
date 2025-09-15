import React, { useState } from 'react';
import API from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function ProgramCreate() {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    await API.post('/programs', { name, description: desc, isPrivate: false });
    nav('/programs');
  };
  return (
    <div className="col-md-6 offset-md-3">
      <h3>Create Program</h3>
      <form onSubmit={submit}>
        <div className="mb-2"><input required className="form-control" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>
        <div className="mb-2"><textarea required className="form-control" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /></div>
        <button className="btn btn-primary">Create</button>
      </form>
    </div>
