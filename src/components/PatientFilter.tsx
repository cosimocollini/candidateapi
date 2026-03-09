import React from 'react';
import { usePatients } from '../context/PatientContext';

const PatientFilter: React.FC = () => {
  const { filters, setFilters } = usePatients();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  return (
    <div className="search-container">
      <label htmlFor="patient-search">Search patients:</label>
      <input
        id="patient-search"
        type="text"
        placeholder="Search by name..."
        value={filters.search}
        onChange={handleSearchChange}
        className="search-input"
        aria-label="Search patients by family or given name"
      />
    </div>
  );
};

export default PatientFilter;
