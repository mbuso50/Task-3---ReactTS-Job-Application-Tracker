import { useState } from 'react';
import type { Job } from '../../validation/types';
import './JobForm.css';

interface JobFormProps {
    onSubmit: (job: Omit<Job, 'id'>) => void;
    onCancel: () => void;
}

const JobForm = ({ onSubmit, onCancel }: JobFormProps) => {
    const [formData, setFormData] = useState<Omit<Job, 'id'>>({
        company: '',
        title: '',
        status: 'Applied',
        date: new Date().toLocaleDateString('en-CA'),
        userId: '',
        location: '',
        description: '',
        requirements: [],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        // Special handling for requirements to convert string to array
        if (name === 'requirements') {
            setFormData(prev => ({
                ...prev,
                requirements: value.split('\n').filter(line => line.trim())
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Prepare the data to submit
        const jobToSubmit = {
            ...formData,
            location: formData.location || undefined, // Convert empty string to undefined
            description: formData.description || undefined // Convert empty string to undefined
        };

        onSubmit(jobToSubmit);
    };

    return (
        <form onSubmit={handleSubmit} className="job-form">
            <h2>Add New Job Application</h2>

            <div className="form-group">
                <label>Company Name</label>
                <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Job Role</label>
                <input
                    type="text"
                    name="role"
                    value={formData.title}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Applied">Applied</option>
                    <option value="Interviewed">Interviewed</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            <div className="form-group">
                <label>Date Applied</label>
                <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Location</label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Job Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                />
            </div>

            <div className="form-group">
                <label>Requirements (one per line)</label>
                <textarea
                    name="requirements"
                    value={formData.requirements.join('\n')}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Enter each requirement on a new line"
                />
            </div>

            <div className="form-actions">
                <button type="button" onClick={onCancel} className="cancel-button">
                    Cancel
                </button>
                <button type="submit" className="submit-button">
                    Save Job
                </button>
            </div>
        </form>
    );
};

export default JobForm;