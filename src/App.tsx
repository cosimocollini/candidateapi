import { useState } from 'react';
import { PatientProvider } from './context/PatientContext';
import PatientGrid from './components/PatientGrid';
import PatientFilter from './components/PatientFilter';
import PatientDialog from './components/PatientDialog';
import type { Patient } from './types/Patient';
import './css/main.css';

function App() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleRowClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedPatient(null);
  };

  return (
    <PatientProvider>
      <div className="app-container">
        <header>
          <h1>Patient Management System</h1>
        </header>

        <main>
          <div className="controls">
            <PatientFilter />
          </div>

          <PatientGrid onRowClick={handleRowClick} />

          <PatientDialog 
            patient={selectedPatient} 
            isOpen={isDialogOpen} 
            onClose={closeDialog} 
          />
        </main>
      </div>
    </PatientProvider>
  );
}

export default App;
