import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const STATUSES = [
  { key: 'new', label: 'New', icon: '🆕' },
  { key: 'contacted', label: 'Contacted', icon: '📞' },
  { key: 'converted', label: 'Converted', icon: '✅' },
  { key: 'lost', label: 'Lost', icon: '❌' },
];

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [followUpForm, setFollowUpForm] = useState({ date: '', note: '' });
  const [savingNote, setSavingNote] = useState(false);
  const [savingFup, setSavingFup] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState({});

  const refresh = async () => {
    try {
      const { data } = await axios.get(`/api/leads/${id}`);
      setLead(data);
      setEditForm({ name: data.name, email: data.email, phone: data.phone || '', company: data.company || '', source: data.source, message: data.message || '' });
    } catch {
      toast.error('Failed to load lead');
      navigate('/leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, [id]);

  const updateStatus = async (status) => {
    try {
      const { data } = await axios.put(`/api/leads/${id}`, { status });
      setLead(data);
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const addNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSavingNote(true);
    try {
      const { data } = await axios.post(`/api/leads/${id}/notes`, { text: noteText });
      setLead(data);
      setNoteText('');
      toast.success('Note added');
    } catch {
      toast.error('Failed to add note');
    } finally {
      setSavingNote(false);
    }
  };

  const deleteNote = async (noteId) => {
    try {
      const { data } = await axios.delete(`/api/leads/${id}/notes/${noteId}`);
      setLead(data);
      toast.success('Note deleted');
    } catch {
      toast.error('Failed to delete note');
    }
  };

  const addFollowUp = async (e) => {
    e.preventDefault();
    if (!followUpForm.date || !followUpForm.note) return;
    setSavingFup(true);
    try {
      const { data } = await axios.post(`/api/leads/${id}/followups`, followUpForm);
      setLead(data);
      setFollowUpForm({ date: '', note: '' });
      toast.success('Follow-up scheduled');
    } catch {
      toast.error('Failed to add follow-up');
    } finally {
      setSavingFup(false);
    }
  };

  const toggleFollowUp = async (fupId) => {
    try {
      const { data } = await axios.put(`/api/leads/${id}/followups/${fupId}`);
      setLead(data);
    } catch {
      toast.error('Failed to update follow-up');
    }
  };

  const saveEdit = async () => {
    try {
      const { data } = await axios.put(`/api/leads/${id}`, editForm);
      setLead(data);
      setEditMode(false);
      toast.success('Lead updated');
    } catch {
      toast.error('Failed to update lead');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (!lead) return null;

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/leads')}>← Back</button>
          <span className={`badge ${lead.status}`}>{lead.status}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2>{lead.name}</h2>
            <p>{lead.email}{lead.company ? ` · ${lead.company}` : ''}</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setEditMode(!editMode)}>
            {editMode ? 'Cancel Edit' : '✏ Edit'}
          </button>
        </div>
      </div>

      <div className="page-body">
        <div className="detail-grid">
          {/* Left column */}
          <div>
            {/* Info card */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="detail-section-title">Contact Info</div>
              {editMode ? (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[['name','Name'],['email','Email'],['phone','Phone'],['company','Company']].map(([k,l]) => (
                      <div className="form-group" key={k}>
                        <label className="form-label">{l}</label>
                        <input className="form-input" value={editForm[k]} onChange={e => setEditForm(f => ({ ...f, [k]: e.target.value }))} />
                      </div>
                    ))}
                    <div className="form-group">
                      <label className="form-label">Source</label>
                      <select className="form-select" value={editForm.source} onChange={e => setEditForm(f => ({ ...f, source: e.target.value }))}>
                        {['Website','Referral','Social Media','Email','Cold Call','Other'].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" value={editForm.message} onChange={e => setEditForm(f => ({ ...f, message: e.target.value }))} />
                  </div>
                  <button className="btn btn-primary" onClick={saveEdit}>Save Changes</button>
                </div>
              ) : (
                <div className="info-grid">
                  <div className="info-item"><div className="info-item-label">Phone</div><div className="info-item-value">{lead.phone || '—'}</div></div>
                  <div className="info-item"><div className="info-item-label">Company</div><div className="info-item-value">{lead.company || '—'}</div></div>
                  <div className="info-item"><div className="info-item-label">Source</div><div className="info-item-value">{lead.source}</div></div>
                  <div className="info-item"><div className="info-item-label">Added</div><div className="info-item-value">{fmtDate(lead.createdAt)}</div></div>
                  {lead.message && (
                    <div className="info-item" style={{ gridColumn: '1 / -1' }}>
                      <div className="info-item-label">Message</div>
                      <div className="info-item-value" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{lead.message}</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="detail-section-title">Notes ({lead.notes.length})</div>
              {lead.notes.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>No notes yet.</p>}
              {[...lead.notes].reverse().map(note => (
                <div key={note._id} className="note-item">
                  <div>
                    <div className="note-text">{note.text}</div>
                    <div className="note-time">{fmt(note.createdAt)}</div>
                  </div>
                  <button className="btn btn-icon btn-danger btn-sm" onClick={() => deleteNote(note._id)} title="Delete note">✕</button>
                </div>
              ))}
              <form onSubmit={addNote} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <input className="form-input" style={{ flex: 1 }} value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Add a note…" />
                <button className="btn btn-primary btn-sm" type="submit" disabled={savingNote}>Add</button>
              </form>
            </div>

            {/* Follow-ups */}
            <div className="card">
              <div className="detail-section-title">Follow-Ups ({lead.followUps.length})</div>
              {lead.followUps.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>No follow-ups scheduled.</p>}
              {lead.followUps.map(fup => (
                <div key={fup._id} className={`followup-item ${fup.completed ? 'done' : ''}`}>
                  <div className={`followup-check ${fup.completed ? 'checked' : ''}`} onClick={() => toggleFollowUp(fup._id)}>
                    {fup.completed && '✓'}
                  </div>
                  <div className="followup-text">
                    <div className="followup-note" style={{ textDecoration: fup.completed ? 'line-through' : 'none' }}>{fup.note}</div>
                    <div className="followup-date">📅 {fmtDate(fup.date)}</div>
                  </div>
                </div>
              ))}
              <form onSubmit={addFollowUp} style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                <input type="date" className="form-input" style={{ width: 150 }} value={followUpForm.date} onChange={e => setFollowUpForm(f => ({ ...f, date: e.target.value }))} required />
                <input className="form-input" style={{ flex: 1 }} value={followUpForm.note} onChange={e => setFollowUpForm(f => ({ ...f, note: e.target.value }))} placeholder="Follow-up note…" required />
                <button className="btn btn-primary btn-sm" type="submit" disabled={savingFup}>Schedule</button>
              </form>
            </div>
          </div>

          {/* Right column - status */}
          <div>
            <div className="card">
              <div className="detail-section-title">Lead Status</div>
              <div className="status-select-wrap">
                {STATUSES.map(s => (
                  <button
                    key={s.key}
                    className={`status-option ${lead.status === s.key ? 'active' : ''}`}
                    onClick={() => lead.status !== s.key && updateStatus(s.key)}
                  >
                    <span>{s.icon}</span>
                    <span>{s.label}</span>
                    {lead.status === s.key && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--accent-bright)' }}>● Current</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
