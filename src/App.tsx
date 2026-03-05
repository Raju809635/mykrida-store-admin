import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { CompetitionsPage } from './pages/CompetitionsPage';
import { ProductsPage } from './pages/ProductsPage';
import { SellersPage } from './pages/SellersPage';

export const App = (): JSX.Element => (
  <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: 16 }}>
    <h1>MyKrida Admin</h1>
    <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
      <Link to="/">Dashboard</Link>
      <Link to="/users">Users</Link>
      <Link to="/competitions">Competitions</Link>
      <Link to="/products">Products</Link>
      <Link to="/sellers">Sellers</Link>
    </nav>
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/competitions" element={<CompetitionsPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/sellers" element={<SellersPage />} />
    </Routes>
  </div>
);
