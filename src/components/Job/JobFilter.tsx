import { useState } from 'react';
import './JobFilter.css';

interface JobFilterProps {
    onFilter: (filter: { status?: string; search?: string }) => void;
}

const JobFilter = ({ onFilter }: JobFilterProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onFilter({ search: searchTerm, status: statusFilter });
    };

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const status = e.target.value;
        setStatusFilter(status);
        onFilter({ search: searchTerm, status });
    };

    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('');
        onFilter({});
    };

    return (
        <form onSubmit={handleSearch} className="job-filter">
            <div className="filter-group">
                <input
                    type="text"
                    placeholder="Search by company or role"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <button type="submit" className="search-button">
                    Search
                </button>
            </div>
            <div className="filter-group">
                <select
                    value={statusFilter}
                    onChange={handleStatusChange}
                    className="status-select"
                >
                    <option value="">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewed">Interviewed</option>
                    <option value="Rejected">Rejected</option>
                </select>
                <button
                    type="button"
                    onClick={clearFilters}
                    className="clear-button"
                >
                    Clear Filters
                </button>
            </div>
        </form>
    );
};

export default JobFilter;