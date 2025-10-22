import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/form.css';

export default function CreateCampaign(){
  const [form, setForm] = useState({title:'', description:'', goal:''});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function update(e){
    setForm({...form, [e.target.name]: e.target.value});
  }

  function submit(e){
    e.preventDefault();
    setError(null);
    setLoading(true);
    const token = localStorage.getItem('fs_token');
    fetch('/api/campaigns', {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: JSON.stringify({ title: form.title, description: form.description, goal: Number(form.goal) })
    }).then(async r => {
      const b = await r.json().catch(()=>null);
      if(!r.ok) throw new Error((b && b.message) ? b.message : 'Failed to create');
      navigate('/campaigns');
    }).catch(err => setError(err.message || 'Create failed'))
      .finally(()=>setLoading(false));
  }

  return (
    <div className="create container">
      <h2>Create Campaign</h2>
      {error && <p className="muted">Error: {error}</p>}
      <form className="form" onSubmit={submit}>
        <label>Title
          <input name="title" value={form.title} onChange={update} required />
        </label>
        <label>Description
          <textarea name="description" value={form.description} onChange={update} required />
        </label>
        <label>Goal Amount (₹)
          <input name="goal" type="number" value={form.goal} onChange={update} required />
        </label>
        <div className="form-actions">
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create campaign'}</button>
        </div>
      </form>
    </div>
  );
}
