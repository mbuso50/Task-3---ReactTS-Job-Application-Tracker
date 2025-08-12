import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { NewJobPosting } from '../../validation/types';
import { JobService } from '../../auth-services/job.service';
import './PostJobPage.css';

const PostJobPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState<NewJobPosting>({
        company: '',
        title: '',
        description: '',
        requirements: [],
        location: '',
        salary: '',
        employmentType: 'Full-time',
        contactEmail: '',
        companyWebsite: '',
        status: 'Active'
    });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRequirementsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const requirements = e.target.value.split('\n').filter(item => item.trim());
        setFormData(prev => ({ ...prev, requirements }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {

            const jobData: NewJobPosting = {
                ...formData,
                title: formData.title || formData.role || '',
                status: 'Active',
                date: new Date().toISOString()
            };

            await JobService.addJob(jobData);
            navigate('/jobs');
        } catch (err) {
            setError('Failed to post job. Please try again.');
            console.error(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="post-job-container">
            <h1>Post a New Job</h1>
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="job-post-form">
                <div className="form-group">
                    <label>Company Name*</label>
                    <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Job Title*</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Job Description*</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows={5}
                    />
                </div>

                <div className="form-group">
                    <label>Requirements (one per line)</label>
                    <textarea
                        value={formData.requirements.join('\n')}
                        onChange={handleRequirementsChange}
                        rows={5}
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            value={formData.location || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Salary</label>
                        <input
                            type="text"
                            name="salary"
                            value={formData.salary || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Employment Type</label>
                        <select
                            name="employmentType"
                            value={formData.employmentType}
                            onChange={handleChange}
                        >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Contact Email</label>
                        <input
                            type="email"
                            name="contactEmail"
                            value={formData.contactEmail || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Company Website</label>
                    <input
                        type="url"
                        name="companyWebsite"
                        value={formData.companyWebsite || ''}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate('/jobs')}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="submit-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Posting...' : 'Post Job'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostJobPage;