// src/components/Acta.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function Acta() {
  const [acta, setActa] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(null);
  const [descripcion, setDescripcion] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    cargarActa();
  }, [id]);

  const cargarActa = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/api/actas/${id}/`);
      if (response.data.success) {
        setActa(response.data.acta);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const crearGestion = async (compromisoId) => {
    if (!descripcion) {
      alert('Escribe una descripción');
      return;
    }

    const formData = new FormData();
    formData.append('compromiso_id', compromisoId);
    formData.append('descripcion', descripcion);

    try {
      await axios.post('http://localhost:8000/api/gestiones/', formData);
      alert('Gestión creada exitosamente');
      setMostrarForm(null);
      setDescripcion('');
      cargarActa();  
    } catch (error) {
      alert('Error al crear gestión');
    }
  };

  if (!acta) {
    return <div>Cargando...</div>;
  }

  return (
    <div>
      <button onClick={() => navigate('/actas')}>← Volver</button>
      
      <h1>{acta.titulo}</h1>
      <p><strong>Estado:</strong> {acta.estado}</p>
      <p><strong>Fecha:</strong> {acta.fecha}</p>
      <p><strong>Descripción:</strong> {acta.descripcion}</p>
      <p><strong>Creador:</strong> {acta.creador}</p>

      <h2>Compromisos</h2>
      {acta.compromisos && acta.compromisos.length > 0 ? (
        <div>
          {acta.compromisos.map(comp => (
            <div key={comp.id} style={{border: '1px solid #ccc', padding: '10px', margin: '5px'}}>
              <p><strong>{comp.descripcion}</strong></p>
              <p>Responsable: {comp.responsable}</p>
              <p>Fecha límite: {comp.fecha_limite}</p>
              <p>Estado: {comp.estado}</p>
              
              
              {comp.gestiones && comp.gestiones.length > 0 && (
                <div style={{marginLeft: '20px', marginTop: '10px', backgroundColor: '#f9f9f9', padding: '5px'}}>
                  <strong>Gestiones realizadas:</strong>
                  {comp.gestiones.map(gest => (
                    <div key={gest.id} style={{borderLeft: '3px solid #ccc', paddingLeft: '10px', margin: '5px 0'}}>
                      <p>{gest.descripcion}</p>
                      <small>Fecha: {gest.fecha}</small>
                    </div>
                  ))}
                </div>
              )}
              
              <button onClick={() => setMostrarForm(comp.id)}>
                Agregar Gestión
              </button>
              
              {mostrarForm === comp.id && (
                <div>
                  <br />
                  <input 
                    type="text"
                    placeholder="Descripción de la gestión"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    style={{width: '300px'}}
                  />
                  <button onClick={() => crearGestion(comp.id)}>Guardar</button>
                  <button onClick={() => setMostrarForm(null)}>Cancelar</button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p>No hay compromisos</p>
      )}

      {acta.archivo_pdf && (
        <div>
          <h3>Archivo PDF</h3>
          <a href={`http://localhost:8000${acta.archivo_pdf}`} target="_blank" rel="noreferrer">
            Ver PDF
          </a>
        </div>
      )}
    </div>
  );
}

export default Acta;