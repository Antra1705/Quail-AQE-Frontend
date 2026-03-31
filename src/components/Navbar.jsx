import React from 'react';
import { User } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      {/* Logo Area */}
      <div 
        onClick={() => setPage('landing')} 
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
      >
        <img 
          src={logo} 
          alt="Quail Logo" 
          style={{ height: '50px' }} 
        />
      </div>

      {/* Center Input */}
      <input 
        type="text" 
        className="nav-search" 
        placeholder="" 
      />

      {/* User Icon */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: '1px solid white',
        cursor: 'pointer'
      }}>
        <User size={20} color="#ffffff" />
      </div>
    </nav>
  );
}
