import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ActasList() {
  const [actas, setActas] = useState([]);
  const [filtroEstado, setFiltroEstado] = useState('');
  const [filtroTitulo, setFiltroTitulo] = useState('');
  const [filtroFecha, setFiltroFecha] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    cargarActas();
  }, [filtroEstado, filtroTitulo, filtroFecha]);

  const cargarActas = async () => {
    try {
     
      const userId = localStorage.getItem('user_id');
      const rol = localStorage.getItem('rol');
      
      
      
      let url = 'http://localhost:8000/api/actas/?';
      
      
      if (userId) url += `user_id=${userId}&`;
      if (rol) url += `rol=${rol}&`;
      
      if (filtroEstado) url += `estado=${filtroEstado}&`;
      if (filtroTitulo) url += `titulo=${filtroTitulo}&`;
      if (filtroFecha) url += `fecha=${filtroFecha}&`;

      
   

      const response = await axios.get(url);
      
     
      
      if (response.data.success) {
        setActas(response.data.actas);
      }
    } catch (error) {
      console.error('Error:', error);
      
    }
  };

  return (
    <div>
      <h1>Panel de Actas</h1>
      
      <p>Usuario logueado: {localStorage.getItem('username')} - Rol: {localStorage.getItem('rol')}</p>
      
      <div>
        <input
          type="text"
          placeholder="Buscar por título"
          value={filtroTitulo}
          onChange={(e) => setFiltroTitulo(e.target.value)}
        />
        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          <option value="PENDIENTE">Pendiente</option>
          <option value="EN_PROCESO">En Proceso</option>
          <option value="COMPLETADA">Completada</option>
        </select>
        <input
          type="date"
          value={filtroFecha}
          onChange={(e) => setFiltroFecha(e.target.value)}
        />
      </div>

      <table border="1" style={{marginTop: '20px', width: '100%'}}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Compromisos</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {actas.map(acta => (
            <tr key={acta.id}>
              <td>{acta.titulo}</td>
              <td>{acta.estado}</td>
              <td>{acta.fecha}</td>
              <td>{acta.compromisos}</td>
              <td>
                <button onClick={() => navigate(`/actas/${acta.id}`)}>
                  Ver Detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <p>Total de actas: {actas.length}</p>
      </div>
    </div>
  );
}

export default ActasList;