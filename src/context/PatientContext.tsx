import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import type { Patient, SortField, SortOrder } from '../types/Patient';

interface PatientContextType {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  filters: { search: string };
  sorting: { field: SortField; order: SortOrder };
  setFilters: React.Dispatch<React.SetStateAction<{ search: string }>>;
  setSorting: React.Dispatch<React.SetStateAction<{ field: SortField; order: SortOrder }>>;
  updatePatient: (updatedPatient: Partial<Patient> & { id: number }) => Promise<void>;
  refreshPatients: () => Promise<void>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

const API_BASE = import.meta.env.VITE_API_BASE;
const BASIC_AUTH = 'Basic ' + btoa(`${import.meta.env.VITE_API_USER}:${import.meta.env.VITE_API_PASSWORD}`);

export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({ search: '' });
  const [sorting, setSorting] = useState<{ field: SortField; order: SortOrder }>({
    field: 'familyName',
    order: 'asc',
  });

  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/Patient/GetList`, {
        headers: {
          'Authorization': BASIC_AUTH,
          'Accept': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Failed to fetch patients');
      const data = await response.json();
      setPatients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePatient = useCallback(async (updatedPatient: Partial<Patient> & { id: number }) => {
    try {
      const response = await fetch(`${API_BASE}/Patient/Update`, {
        method: 'POST',
        headers: {
          'Authorization': BASIC_AUTH,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedPatient),
      });
      if (!response.ok) throw new Error('Update failed');
      
      setPatients(prev => prev.map(patient => patient.id === updatedPatient.id ? { ...patient, ...updatedPatient } : patient));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const filteredAndSortedPatients = useMemo(() => {
    let result = patients.filter(p => 
      p.familyName.toLowerCase().includes(filters.search.toLowerCase()) ||
      p.givenName.toLowerCase().includes(filters.search.toLowerCase())
    );

    result.sort((a, b) => {
      const valA = a[sorting.field];
      const valB = b[sorting.field];
      
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sorting.order === 'asc' 
          ? valA.localeCompare(valB) 
          : valB.localeCompare(valA);
      }
      
      if (typeof valA === 'number' && typeof valB === 'number') {
        return sorting.order === 'asc' ? valA - valB : valB - valA;
      }
      return 0;
    });

    return result;
  }, [patients, filters, sorting]);

  const value = useMemo(() => ({
    patients: filteredAndSortedPatients,
    loading,
    error,
    filters,
    sorting,
    setFilters,
    setSorting,
    updatePatient,
    refreshPatients: fetchPatients
  }), [filteredAndSortedPatients, loading, error, filters, sorting, updatePatient, fetchPatients]);

  return <PatientContext.Provider value={value}>{children}</PatientContext.Provider>;
};

export const usePatients = () => {
  const context = useContext(PatientContext);
  if (!context) throw new Error('usePatients must be used within a PatientProvider');
  return context;
};
