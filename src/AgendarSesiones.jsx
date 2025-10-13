import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPhone,
  FaChartLine,
  FaUsers,
  FaUserTie,
  FaCalendarAlt,
  FaSignOutAlt,
  FaUser,
} from 'react-icons/fa';

// ✅ BASE_URL actualizado
const BASE_URL = "http://localhost:8080";

// --- Header ---
const Header = ({ title, subtitle, onNewSession }) => (
  <header
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
    }}
  >
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700 }}>{title}</h1>
      <p style={{ fontSize: '14px', color: '#6b7280' }}>{subtitle}</p>
    </div>
    <button
      onClick={onNewSession}
      style={{
        backgroundColor: '#0d9488',
        color: '#fff',
        fontWeight: 600,
        border: 'none',
        borderRadius: '10px',
        padding: '10px 18px',
        cursor: 'pointer',
        boxShadow: '0 3px 6px rgba(0,0,0,0.1)',
      }}
    >
      Nueva Sesión
    </button>
  </header>
);

// --- Barra de progreso ---
const ProgressBar = ({ percentage }) => (
  <div style={{ width: '100%' }}>
    <div
      style={{
        width: '100%',
        backgroundColor: '#e5e7eb',
        borderRadius: '10px',
        height: '8px',
        marginBottom: '6px',
      }}
    >
      <div
        style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: '#22c55e',
          borderRadius: '10px',
          transition: 'width 0.4s ease',
        }}
      ></div>
    </div>
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        color: '#6b7280',
      }}
    >
      <span>Progreso: {percentage}%</span>
    </div>
  </div>
);

// --- Tarjeta de sesión ---
const SessionCard = ({ nombre, progreso }) => (
  <div
    style={{
      backgroundColor: '#fff',
      borderRadius: '15px',
      padding: '16px',
      boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
    }}
  >
    <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>
      Sesión - {nombre}
    </h3>
    <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '10px' }}>
      Terapia Cognitivo-Conductual
    </p>
    <ProgressBar percentage={progreso} />
  </div>
);

// --- Sidebar ---
const NavItem = ({ icon: Icon, label, to, isActive, isBottom }) => (
  <Link
    to={to}
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px',
      marginBottom: '6px',
      borderRadius: '10px',
      textDecoration: 'none',
      cursor: 'pointer',
      fontWeight: isActive ? 600 : 500,
      color: isActive ? '#fff' : '#444',
      backgroundColor: isActive ? '#0d9488' : 'transparent',
      boxShadow: isActive ? '0 3px 8px rgba(0,0,0,0.15)' : 'none',
      marginTop: isBottom ? 'auto' : undefined,
    }}
  >
    <Icon style={{ width: '20px', height: '20px', marginRight: '10px' }} />
    <span>{label}</span>
  </Link>
);

const Sidebar = () => {
  const navItems = [
    { icon: FaPhone, label: 'Llamadas', to: '/llamadas' },
    { icon: FaChartLine, label: 'Reportes', to: '/reportes' },
    { icon: FaUsers, label: 'Grupos', to: '/grupos' },
    { icon: FaUserTie, label: 'Empleado', to: '/empleado' },
    { icon: FaCalendarAlt, label: 'Agendar Sesión', to: '/agendar-sesion', isActive: true },
  ];

  return (
    <aside
      style={{
        width: '250px',
        backgroundColor: '#fff',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '4px 0 12px rgba(0,0,0,0.05)',
        height: '100vh',
        position: 'fixed',
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            padding: '6px',
          }}
        >
          <FaUser
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#f3f4f6',
              borderRadius: '50%',
              padding: '6px',
              marginRight: '12px',
              color: '#444',
            }}
          />
          <div>
            <h2 style={{ fontSize: '15px', fontWeight: 600 }}>Supervisor</h2>
            <p style={{ fontSize: '12px', color: '#777' }}>Jefe - Supervisión Activa</p>
          </div>
        </div>
        <nav>
          {navItems.map((item, idx) => (
            <NavItem key={idx} {...item} />
          ))}
        </nav>
      </div>
      <NavItem icon={FaSignOutAlt} label="Salir" to="/logout" isBottom />
    </aside>
  );
};

// --- Modal para nueva sesión ---
const ModalNuevaSesion = ({ onClose, onSave }) => {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoSeleccionado, setEmpleadoSeleccionado] = useState('');
  const [tipoTerapia, setTipoTerapia] = useState('');
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    const fetchEmpleados = async () => {
      const res = await fetch(`${BASE_URL}/usuarios/rol/EMPLEADO`);
      const data = await res.json();
      setEmpleados(data);
    };
    fetchEmpleados();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emp = empleados.find(e => e.id === parseInt(empleadoSeleccionado));

    const nuevaSesion = {
      idEmpleado: parseInt(empleadoSeleccionado),
      nombrePaciente: emp ? emp.usuario : '',
      tipoTerapia,
      progreso,
      horaInicio: '15:30:00',
      horaFin: '16:30:00',
      fechaSesion: new Date().toISOString().split('T')[0],
      estadoSesion: 'Programada',
    };

    await fetch(`${BASE_URL}/sesiones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevaSesion),
    });

    onSave();
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.3)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '12px',
          width: '400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <h2>Nueva Sesión</h2>

        <label>Empleado:</label>
        <select
          required
          value={empleadoSeleccionado}
          onChange={(e) => setEmpleadoSeleccionado(e.target.value)}
        >
          <option value="">Seleccione un empleado</option>
          {empleados.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.usuario}
            </option>
          ))}
        </select>

        <label>Tipo de Terapia:</label>
        <input
          type="text"
          value={tipoTerapia}
          onChange={(e) => setTipoTerapia(e.target.value)}
          required
        />

        <label>Progreso inicial:</label>
        <input
          type="number"
          min="0"
          max="100"
          value={progreso}
          onChange={(e) => setProgreso(e.target.value)}
          required
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button type="button" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" style={{ backgroundColor: '#0d9488', color: '#fff' }}>
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
};

// --- Página principal ---
const AgendarSesiones = () => {
  const [sesiones, setSesiones] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchSesiones = async () => {
    const res = await fetch(`${BASE_URL}/sesiones`);
    const data = await res.json();
    setSesiones(data);
  };

  useEffect(() => {
    fetchSesiones();
  }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: '#f9fafb' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '250px', padding: '24px' }}>
        <Header
          title="Agendar Sesiones"
          subtitle="Supervisa y gestiona tus sesiones activas"
          onNewSession={() => setIsModalOpen(true)}
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '20px',
          }}
        >
          {sesiones.map((s, i) => (
            <SessionCard key={i} nombre={s.nombrePaciente} progreso={s.progreso} />
          ))}
        </div>

        {isModalOpen && (
          <ModalNuevaSesion onClose={() => setIsModalOpen(false)} onSave={fetchSesiones} />
        )}
      </main>
    </div>
  );
};

export default AgendarSesiones;
