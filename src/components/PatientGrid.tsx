import React from 'react';
import { usePatients } from '../context/PatientContext';
import type { Patient, SortField } from '../types/Patient';

interface PatientGridProps {
  onRowClick: (patient: Patient) => void;
}

const PatientGrid: React.FC<PatientGridProps> = ({ onRowClick }) => {
  const { patients, sorting, setSorting, loading } = usePatients();

  const handleSort = (field: SortField) => {
    setSorting(prev => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc'
    }));
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString();
  };

  if (loading) return <div role="status">Loading patients...</div>;

  return (
    <div className="grid-container">
      <table className="patient-table" aria-label="Patient list">
        <thead>
          <tr>
            <th onClick={() => handleSort('familyName')}>
              <button aria-sort={sorting.field === 'familyName' ? (sorting.order === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Family Name {sorting.field === 'familyName' && (sorting.order === 'asc' ? '↑' : '↓')}
              </button>
            </th>
            <th onClick={() => handleSort('givenName')}>
              <button aria-sort={sorting.field === 'givenName' ? (sorting.order === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Given Name {sorting.field === 'givenName' && (sorting.order === 'asc' ? '↑' : '↓')}
              </button>
            </th>
            <th onClick={() => handleSort('sex')}>
              <button aria-sort={sorting.field === 'sex' ? (sorting.order === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Sex {sorting.field === 'sex' && (sorting.order === 'asc' ? '↑' : '↓')}
              </button>
            </th>
            <th onClick={() => handleSort('birthDate')}>
              <button aria-sort={sorting.field === 'birthDate' ? (sorting.order === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Birth Date {sorting.field === 'birthDate' && (sorting.order === 'asc' ? '↑' : '↓')}
              </button>
            </th>
            <th>Parameters Count</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(patient => {
            const hasAlarm = patient.parameters.some(p => p.alarm);
            return (
              <tr 
                key={patient.id} 
                onClick={() => onRowClick(patient)}
                className="patient-table-row"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onRowClick(patient)}
                aria-label={`View details for ${patient.givenName} ${patient.familyName}`}
              >
                <td>{patient.familyName}</td>
                <td>{patient.givenName}</td>
                <td>{patient.sex}</td>
                <td>{formatDate(patient.birthDate)}</td>
                <td>{patient.parameters.length}</td>
                <td>
                  {hasAlarm && (
                    <span className="alarm-indicator" role="img" aria-label="Alarm active" title="At least one parameter is in alarm state">
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PatientGrid;
