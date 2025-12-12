import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [newPatient, setNewPatient] = useState({
    nombre: '',
    apellido: '',
    dni: '',
    email: '',
    telefono: '',
    password: ''
  });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await axios.get('/api/admin/patients', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setPatients(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreatePatient = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/admin/patients', newPatient, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchPatients();
      setNewPatient({
        nombre: '',
        apellido: '',
        dni: '',
        email: '',
        telefono: '',
        password: ''
      });
    } catch (err) {
      alert('Error creating patient');
    }
  };

  return (
    <div>
      <h1>Panel de Administrador</h1>
      <h2>Crear Paciente</h2>
      <form onSubmit={handleCreatePatient}>
        <input
          type="text"
          placeholder="Nombre"
          value={newPatient.nombre}
          onChange={(e) => setNewPatient({ ...newPatient, nombre: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Apellido"
          value={newPatient.apellido}
          onChange={(e) => setNewPatient({ ...newPatient, apellido: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="DNI"
          value={newPatient.dni}
          onChange={(e) => setNewPatient({ ...newPatient, dni: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={newPatient.email}
          onChange={(e) => setNewPatient({ ...newPatient, email: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={newPatient.telefono}
          onChange={(e) => setNewPatient({ ...newPatient, telefono: e.target.value })}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={newPatient.password}
          onChange={(e) => setNewPatient({ ...newPatient, password: e.target.value })}
          required
        />
        <button type="submit">Crear Paciente</button>
      </form>
      <h2>Pacientes</h2>
      <ul>
        {patients.map((patient) => (
          <li key={patient.id}>{patient.nombre} {patient.apellido} - {patient.dni}</li>
        ))}
      </ul>
    </div>
  );
}

export default AdminDashboard;