// src/components/Login.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.post('http://localhost:8000/api/login/', {
        username,
        password
      });

    

      if (response.data.success) {
        // AGREGAR ESTOS CONSOLE.LOG PARA VER CADA VALOR
        console.log('user_id:', response.data.user_id);
        console.log('rol:', response.data.rol);
        console.log('username:', response.data.username);
        console.log('email:', response.data.email);

        localStorage.setItem('username', response.data.username);
        localStorage.setItem('email', response.data.email);
        localStorage.setItem('user_id', response.data.user_id);  // AGREGAR
        localStorage.setItem('rol', response.data.rol);  // AGREGAR
        
   
        
        navigate('/actas');
      }
    } catch (error) {
      console.error('Error en login:', error);
      setError('Credenciales inválidas');
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Email o Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}

export default Login;