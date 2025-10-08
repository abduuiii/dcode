import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from './pages/Register';
import LoginPage from './pages/LoginPage';
import Engineer from './pages/Engineer';
import SiteEngineer from './pages/SiteEngineer';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='reg' element = { <Register /> } />
        <Route path='/' element = { <LoginPage /> } />
        <Route path='dashboard/engineer' element = { <Engineer /> } />
        <Route path='dashboard/site-engineer' element = { <SiteEngineer /> } />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);