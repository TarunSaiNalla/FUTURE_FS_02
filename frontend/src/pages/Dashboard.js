import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/leads/stats')
      .then(r => setStats(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Overview of your lead pipeline</p>
      </div>
      <div className="page-body">
        <div className="stats-grid">
          <div className="stat-card purple">
            <div className="stat-icon">🎯</div>
            <div className="stat-label">Total Leads</div>
            <div className="stat-value">{stats?.total ?? 0}</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-icon">🆕</div>
            <div className="stat-label">New</div>
            <div className="stat-value">{stats?.newLeads ?? 0}</div>
          </div>
          <div className="stat-card amber">
            <div className="stat-icon">📞</div>
            <div className="stat-label">Contacted</div>
            <div className="stat-value">{stats?.contacted ?? 0}</div>
          </div>
          <div className="stat-card green">
            <div className="stat-icon">✅</div>
            <div className="stat-label">Converted</div>
            <div className="stat-value">{stats?.converted ?? 0}</div>
          </div>
          <div className="stat-card red">
            <div className="stat-icon">❌</div>
            <div className="stat-label">Lost</div>
            <div className="stat-value">{stats?.lost ?? 0}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Recent leads */}
          <div className="card">
            <div className="detail-section-title" style={{ marginBottom: 14 }}>Recent Leads</div>
            {stats?.recent?.length === 0 ? (
              <div className="empty-state" style={{ padding: '24px 0' }}>
                <p>No leads yet</p>
              </div>
            ) : (
              stats?.recent?.map(lead => (
                <div
                  key={lead._id}
                  onClick={() => navigate(`/leads/${lead._id}`)}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{lead.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{lead.email}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className={`badge ${lead.status}`}>{lead.status}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{fmt(lead.createdAt)}</span>
                  </div>
                </div>
              ))
            )}
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} onClick={() => navigate('/leads')}>
              View all leads →
            </button>
          </div>

          {/* By source */}
          <div className="card">
            <div className="detail-section-title" style={{ marginBottom: 14 }}>Leads by Source</div>
            {stats?.bySource?.length === 0 ? (
              <div className="empty-state" style={{ padding: '24px 0' }}><p>No data yet</p></div>
            ) : (
              stats?.bySource?.map(s => {
                const pct = stats.total > 0 ? Math.round((s.count / stats.total) * 100) : 0;
                return (
                  <div key={s._id} style={{ marginBottom: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 13 }}>{s._id}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{s.count} ({pct}%)</span>
                    </div>
                    <div style={{ background: 'var(--bg)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', borderRadius: 4, transition: 'width 0.6s ease' }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
