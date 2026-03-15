import React, { useState } from "react";
import AddCandidateForm from "./components/AddCandidateForm";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>LTI - Applicant Tracking System</h1>
        <button className="btn-add-candidate" onClick={() => setShowForm(true)}>
          ➕ Añadir Candidato
        </button>
      </header>

      <main className="App-main">
        <p>Bienvenido al sistema de seguimiento de candidatos.</p>
      </main>

      {showForm && (
        <AddCandidateForm
          onClose={() => setShowForm(false)}
          onSuccess={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;
