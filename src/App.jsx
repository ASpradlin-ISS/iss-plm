import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import ComponentsPage from './pages/Components';
import Pages from './pages/Pages';
import Blank from './pages/Blank';
import Login from './pages/Login';
import Settings from './pages/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout><Outlet /></DashboardLayout>}>
          <Route index element={<Dashboard />} />
          <Route path="components" element={<ComponentsPage />} />
          <Route path="pages" element={<Pages />} />
          <Route path="pages/blank" element={<Blank />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Auth routes outside of DashboardLayout */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
