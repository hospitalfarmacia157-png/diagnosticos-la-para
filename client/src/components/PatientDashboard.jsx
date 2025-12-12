import { useState, useEffect } from 'react';
import axios from 'axios';

function PatientDashboard() {
  const [studies, setStudies] = useState([]);

  useEffect(() => {
    fetchStudies();
  }, []);

  const fetchStudies = async () => {
    try {
      const res = await axios.get('/api/patient/studies', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStudies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Panel de Paciente</h1>
      <h2>Mis Estudios</h2>
      <ul>
        {studies.map((study) => (
          <li key={study.id}>
            {study.tipo_estudio} - {study.fecha}
            <a href={study.informe_pdf_url} target="_blank" rel="noopener noreferrer">Ver Informe</a>
            {study.imagenes_urls.map((url, index) => (
              <img key={index} src={url} alt={`Imagen ${index + 1}`} width="100" />
            ))}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PatientDashboard;