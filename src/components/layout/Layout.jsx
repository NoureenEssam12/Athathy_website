// src/components/layout/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { ThemeProvider } from '../../context/ThemeContext';

export default function Layout() {
  return (
    <ThemeProvider>
      <div className="bg-gradient-to-br from-[rgb(var(--bg-primary))] via-[rgb(var(--bg-secondary))] to-[rgb(var(--bg-primary))] text-[rgb(var(--text-primary))] min-h-screen overflow-x-hidden relative transition-colors duration-500">
        <div className="fixed w-[600px] h-[600px] bg-radial-glow top-[-10%] left-[-10%] z-0 pointer-events-none"></div>
        <div className="fixed w-[500px] h-[500px] bg-radial-glow bottom-[-10%] right-[-10%] z-0 pointer-events-none"></div>
        
        <Navbar />
        <main className="relative z-10">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}