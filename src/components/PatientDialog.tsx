import React, { useState, useEffect } from 'react';
import type { Patient } from '../types/Patient';
import { usePatients } from '../context/PatientContext';

interface PatientDialogProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
}

const PatientDialog: React.FC<PatientDialogProps> = ({
  patient,
  isOpen,
  onClose,
}) => {
  const { updatePatient } = usePatients();
  const [formData, setFormData] = useState<Partial<Patient>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (patient) {
      setFormData({
        familyName: patient.familyName,
        givenName: patient.givenName,
        sex: patient.sex,
      });
    }
  }, [patient]);

  if (!isOpen || !patient) return null;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updatePatient({ id: patient.id, ...formData });
      onClose();
    } catch (err) {
      alert(
        'Error updating patient: ' +
          (err instanceof Error ? err.message : 'Unknown error'),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="dialog-overlay"
      role="dialog"
      aria-labelledby="dialog-title"
      aria-modal="true">
      <div className="dialog-content">
        <h2 id="dialog-title">Patient Detail & Edit</h2>

        <div className="dialog-inner-wrapper">
          <form onSubmit={handleSubmit} className="patient-form">
            <div className="form-group">
              <label htmlFor="familyName">Family Name</label>
              <input
                id="familyName"
                name="familyName"
                value={formData.familyName || ''}
                onChange={handleInputChange}
                required
                minLength={2}
                maxLength={20}
              />
            </div>
            <div className="form-group">
              <label htmlFor="givenName">Given Name</label>
              <input
                id="givenName"
                name="givenName"
                value={formData.givenName || ''}
                onChange={handleInputChange}
                required
                minLength={2}
                maxLength={20}
              />
            </div>
            <div className="form-group">
              <label htmlFor="sex">Sex</label>
              <select
                id="sex"
                name="sex"
                value={formData.sex || ''}
                onChange={handleInputChange}>
                <option value="M">M</option>
                <option value="F">F</option>
                <option value="O">Other</option>
              </select>
            </div>

            <div className="static-info">
              <p>
                <strong>Birth Date:</strong>{' '}
                {new Date(patient.birthDate).toLocaleDateString()}
              </p>
            </div>
            <div className="dialog-actions">
              <button type="button" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </button>
              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save Changes ✓'}
              </button>
            </div>
          </form>

          <div className="parameters-grid-wrapper">
            <h3>Parameters</h3>
            <table className="parameters-table" aria-label="Patient parameters">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Value</th>
                  <th>Alarm</th>
                </tr>
              </thead>
              <tbody>
                {patient.parameters.map((param) => (
                  <tr key={param.id}>
                    <td>{param.name}</td>
                    <td>{param.value}</td>
                    <td>
                      {param.alarm && (
                        <span
                          className="alarm-indicator"
                          role="img"
                          aria-label="Alarm active"
                          title="At least one parameter is in alarm state"></span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDialog;
