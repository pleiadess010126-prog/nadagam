'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewProject() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        genre: 'Sci-Fi',
        target_audience: 'Adults',
        runtime_minutes: 90,
        languages: 'English',
        pricing_tier: 'Starter'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch('http://localhost:8000/api/projects/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                router.push('/dashboard');
            } else {
                alert('Failed to create project');
            }
        } catch (error) {
            console.error(error);
            alert('Error connecting to backend');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: '5rem', maxWidth: '800px' }}>
            <h1 className="gradient-text" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Start New Production</h1>

            <form className="glass-panel" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ opacity: 0.7 }}>Movie Title</label>
                    <input
                        type="text"
                        required
                        placeholder="e.g. Antigravity"
                        style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem' }}
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ opacity: 0.7 }}>Genre</label>
                        <select
                            style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem' }}
                            value={formData.genre}
                            onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                        >
                            <option value="Sci-Fi">Sci-Fi</option>
                            <option value="Action">Action</option>
                            <option value="Drama">Drama</option>
                            <option value="Horror">Horror</option>
                            <option value="Documentary">Documentary</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ opacity: 0.7 }}>Pricing Tier</label>
                        <select
                            style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem' }}
                            value={formData.pricing_tier}
                            onChange={(e) => setFormData({ ...formData, pricing_tier: e.target.value })}
                        >
                            <option value="Starter">Starter ($6/min)</option>
                            <option value="Pro">Pro ($15/min)</option>
                            <option value="Enterprise">Enterprise ($30/min)</option>
                        </select>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ opacity: 0.7 }}>Target Audience</label>
                        <input
                            type="text"
                            required
                            style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem' }}
                            value={formData.target_audience}
                            onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ opacity: 0.7 }}>Runtime (Minutes)</label>
                        <input
                            type="number"
                            required
                            style={{ padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem' }}
                            value={formData.runtime_minutes}
                            onChange={(e) => setFormData({ ...formData, runtime_minutes: parseInt(e.target.value) })}
                        />
                    </div>
                </div>

                <button className="btn-primary" type="submit" disabled={isSubmitting} style={{ marginTop: '1rem' }}>
                    {isSubmitting ? 'Initializing Agents...' : 'Initialize Production Phase'}
                </button>
            </form>
        </div>
    );
}
