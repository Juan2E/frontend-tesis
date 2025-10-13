import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./Login";
import CrearUsuario from "./CrearUsuario";
import InicioEmpleado from "./InicioEmpleado";
import IA from "./IA";
import Preguntas from "./Preguntas";
import Perfil from "./Perfil";
import Progreso from "./Progreso";
import Recursos from "./Recursos";
import Tareas from "./Tarea";
import Configuracion from "./Configuracion"; 
import GrupoTrabajo from "./GrupoTrabajo";
import EstadisticasLlamadas from "./Llamada";
import ReportesProductividad from "./Reportes";
import EmployeeDashboard from "./Empleado.jsx"
import AgendarSesiones from "./AgendarSesiones";

function App() {
  const [rol, setRol] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("usuario");
    if (savedUser) {
      setRol(JSON.parse(savedUser).rol);
    }
    setCargando(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("usuario");
    setRol(null);
  };

  const AccesoDenegado = () => (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-4">⛔ Acceso denegado</h2>
      <p className="text-gray-700">
        Debes iniciar sesión con una cuenta válida para ver esta página.
      </p>
    </div>
  );

  if (cargando) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <p className="text-lg text-gray-600">Cargando...</p>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login setRol={setRol} />} />

        {/* RUTAS ADMIN */}
        <Route
          path="/crear-usuario"
          element={rol === "ADMIN" ? <CrearUsuario /> : <AccesoDenegado />}
        />
        <Route
          path="/inicio-jefe"
          element={rol === "ADMIN" ? <InicioEmpleado handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

        {/* RUTAS EMPLEADO */}
        <Route
          path="/inicio-empleado"
          element={rol === "EMPLEADO" ? <InicioEmpleado handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        <Route
          path="/chat-ia"
          element={rol === "EMPLEADO" ? <IA handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        <Route
          path="/preguntas-diarias"
          element={rol === "EMPLEADO" ? <Preguntas handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        <Route
          path="/mi-progreso"
          element={rol === "EMPLEADO" ? <Progreso handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        <Route
          path="/recursos"
          element={rol === "EMPLEADO" ? <Recursos handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        <Route
          path="/tareas"
          element={rol === "EMPLEADO" ? <Tareas handleLogout={handleLogout} /> : <AccesoDenegado />}
        />
        {/* ✅ NUEVA RUTA CONFIGURACIÓN */}
        <Route
          path="/configuracion"
          element={rol === "EMPLEADO" ? <Configuracion handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

        <Route
          path="/grupo-trabajo"
          element={rol === "JEFE" ? <GrupoTrabajo handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

        <Route
          path="/sesiones"
          element={rol === "JEFE" ? <AgendarSesiones  handleLogout={handleLogout} /> : <AccesoDenegado />}
        />


         <Route
          path="/Llamada"
          element={rol === "JEFE" ? <EstadisticasLlamadas handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

         <Route
          path="/Reporte"
          element={rol === "JEFE" ? <ReportesProductividad handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

        <Route
          path="/empleado"
          element={rol === "JEFE" ? <EmployeeDashboard handleLogout={handleLogout} /> : <AccesoDenegado />}
        />

        {/* PERFIL */}
        <Route
          path="/perfil"
          element={rol === "EMPLEADO" ? <Perfil handleLogout={handleLogout} /> : <Navigate to="/" replace />}
        />

        {/* RUTA POR DEFECTO */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
