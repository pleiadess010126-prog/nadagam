'use client';

import { useState, useEffect } from 'react';

interface Project {
    id: number;
    title: string;
    genre: string;
    status: string;
    current_mits_cost: number;
}

export default function Dashboard() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/projects/')
            .then(res => res.json())
            .then(data => {
                setProjects(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="container" style={{ paddingTop: '5rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>Studio Dashboard</h1>
                <button className="btn-primary" onClick={() => window.location.href = '/new-project'}>
                    New Production
                </button>
            </header>

            <div className="glass-panel" style={{ padding: '2rem', minHeight: '600px' }}>
                {loading ? (
                    <p>Loading projects...</p>
                ) : projects.length === 0 ? (
                    <div style={{ textAlign: 'center', marginTop: '10rem' }}>
                        <h3 style={{ opacity: 0.5 }}>No active productions.</h3>
                        <p style={{ opacity: 0.3 }}>Start your first cinematic journey from the home page.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                        {projects.map(project => (
                            <div key={project.id} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                                <h3 style={{ marginBottom: '0.5rem' }}>{project.title}</h3>
                                <p style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '1rem' }}>{project.genre}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', borderRadius: '20px', background: 'var(--primary)', opacity: 0.8 }}>
                                        {project.status.toUpperCase()}
                                    </span>
                                    <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>
                                        {project.current_mits_cost} MITS
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
