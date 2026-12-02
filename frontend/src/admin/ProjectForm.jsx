
import React from 'react';
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api';

export default function ProjectForm() {
    const { id } = useParams();
    const edit = Boolean(id);

    const [form, setForm] = useState({
        title: '',
        category: '',
        short_description: '',
        description: '',
        objectives: '',
        location: '',
        status: 'Ongoing',
        is_featured: false
    });

    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState('');
    const [status, setStatus] = useState('');

    const nav = useNavigate();

    // Load existing project when editing
    useEffect(() => {
        if (edit) {
            api.get(`/projects/${id}/`)
                .then(r => {
                    setForm(r.data);
                    setOldImage(r.data.cover_image || '');
                })
                .catch(() => {
                    setStatus('Could not load project details.');
                });
        }
    }, [id]);

    // Handle input changes
    const change = e => {
        setForm({
            ...form,
            [e.target.name]:
                e.target.type === 'checkbox'
                    ? e.target.checked
                    : e.target.value
        });
    };

    // Save project
    async function submit(e) {
        e.preventDefault();
        setStatus('Saving...');

        const data = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            data.append(key, value);
        });

        // Upload image only if a new one is selected
        if (image) {
            data.append('cover_image', image);
        }

        try {
            if (edit) {
                await api.patch(`/projects/${id}/`, data, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
            } else {
                await api.post('/projects/', data, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
            }

            nav('/admin');
        } catch (error) {
            console.log(error.response?.data);
            setStatus('Could not save. Check the fields and try again.');
        }
    }

    // Display existing image URL
    const imageUrl = oldImage
        ? oldImage.startsWith('http')
            ? oldImage
            : `http://127.0.0.1:8000${oldImage}`
        : '';

    return (
        <section className="admin-form-page">

            <Link to="/admin" className="back-link">
                ← Back to dashboard
            </Link>

            <h1>{edit ? 'Edit project' : 'Add a new project'}</h1>

            <p>
                Enter the information visitors will see on the ASSO website.
            </p>

            <form className="admin-edit-form" onSubmit={submit}>

                <label>
                    Project title *
                    <input
                        required
                        name="title"
                        value={form.title}
                        onChange={change}
                    />
                </label>

                <div className="form-row">

                    <label>
                        Category
                        <input
                            name="category"
                            value={form.category || ''}
                            onChange={change}
                            placeholder="e.g. Livelihoods"
                        />
                    </label>

                    <label>
                        Status
                        <select
                            name="status"
                            value={form.status}
                            onChange={change}
                        >
                            <option>Ongoing</option>
                            <option>Completed</option>
                            <option>Upcoming</option>
                        </select>
                    </label>

                </div>

                <label>
                    Short description
                    <textarea
                        rows="2"
                        name="short_description"
                        value={form.short_description || ''}
                        onChange={change}
                    />
                </label>

                <label>
                    Full project details *
                    <textarea
                        required
                        rows="6"
                        name="description"
                        value={form.description || ''}
                        onChange={change}
                    />
                </label>

                <label>
                    Objectives
                    <textarea
                        rows="3"
                        name="objectives"
                        value={form.objectives || ''}
                        onChange={change}
                    />
                </label>

                <label>
                    Location
                    <input
                        name="location"
                        value={form.location || ''}
                        onChange={change}
                    />
                </label>

                <label>
                    Project cover photo
                    <input
                        type="file"
                        accept="image/*"
                        onChange={e => setImage(e.target.files[0] || null)}
                    />
                </label>

                {oldImage && (
                    <div>
                        <p>Current photo:</p>
                        <img
                            src={imageUrl}
                            alt="Current project"
                            width="180"
                        />
                    </div>
                )}

                {image && (
                    <p>New photo selected: {image.name}</p>
                )}

                <label className="check-label">
                    <input
                        type="checkbox"
                        name="is_featured"
                        checked={Boolean(form.is_featured)}
                        onChange={change}
                    />
                    Feature this project on the homepage
                </label>

                <button className="button button-dark" type="submit">
                    Save project
                </button>

                {status && <p>{status}</p>}

            </form>
        </section>
    );
}
