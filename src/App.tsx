import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Clientes from './pages/Clientes';
import Clases from './pages/Clases';
import Membresias from './pages/Membresias';
import Configuracion from './pages/Configuracion';
import Login from './pages/Login';

// Importar documentación
import { SDLC } from './pages/docs/SDLC';
import { Requirements } from './pages/docs/Requirements';
import { UserStories } from './pages/docs/UserStories';
import { Gherkin } from './pages/docs/Gherkin';
import { Backlog } from './pages/docs/Backlog';
import { Architecture } from './pages/docs/Architecture';
import { SolidPatterns } from './pages/docs/SolidPatterns';
import { UML } from './pages/docs/UML';
import { ERDiagram } from './pages/docs/ERDiagram';
import { FlowDiagram } from './pages/docs/FlowDiagram';

// Componente que actúa como "Guardia de Seguridad"
const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('gym_auth_token') === 'true';
  
  // Si está autenticado, muestra las rutas hijas (<Outlet />), si no, lo patea al login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta Pública */}
        <Route path="/login" element={<Login />} />

        {/* Rutas Privadas (Protegidas por el guardia) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="clientes" element={<Clientes />} />
            <Route path="clases" element={<Clases />} />
            <Route path="membresias" element={<Membresias />} />
            <Route path="configuracion" element={<Configuracion />} />
            
            {/* Rutas de Documentación */}
            <Route path="docs/sdlc" element={<SDLC />} />
            <Route path="docs/requisitos" element={<Requirements />} />
            <Route path="docs/historias" element={<UserStories />} />
            <Route path="docs/gherkin" element={<Gherkin />} />
            <Route path="docs/backlog" element={<Backlog />} />
            <Route path="docs/arquitectura" element={<Architecture />} />
            <Route path="docs/solid" element={<SolidPatterns />} />
            <Route path="docs/uml" element={<UML />} />
            <Route path="docs/er" element={<ERDiagram />} />
            <Route path="docs/flujos" element={<FlowDiagram />} />
          </Route>
        </Route>

        {/* Ruta comodín: si el usuario escribe cualquier cosa, lo mandamos al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
