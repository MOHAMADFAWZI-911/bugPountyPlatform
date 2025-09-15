import React, { useState } from 'react';
import API, { setAuthToken } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totp, setTotp] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await API.post('/auth/login', { email, password, totp });
    const token = res.data.token;
    localStorage.setItem('token', token);
    setAuthToken(token);
    onLogin({ token });
    nav('/dashboard');
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div className="mb-2"><input required type="email" className="form-control" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div className="mb-2"><input required type="password" className="form-control" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div className="mb-2"><input className="form-control" placeholder="2FA Token (if enabled)" value={totp} onChange={e=>setTotp(e.target.value)} /></div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
