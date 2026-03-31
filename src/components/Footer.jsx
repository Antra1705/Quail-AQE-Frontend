import React from 'react';
import { Video } from 'lucide-react';

export default function Footer() {
  return (
    <footer 
      style={{ 
        background: 'linear-gradient(180deg, #2E4066 0%, #18223B 100%)', 
        borderTop: '1px solid rgba(76, 111, 255, 0.4)',
        padding: '50px 80px 30px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '40px',
        position: 'relative',
        zIndex: 10,
        marginTop: 'auto',
        width: '100%',
        fontFamily: 'Unbounded, sans-serif'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        
        {/* Left Footer Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ fontSize: '32px', fontWeight: 600, color: 'white', marginBottom: '8px' }}>Project</h4>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontSize: '18px', textDecoration: 'underline', fontWeight: 500 }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg> 
            Github
          </a>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'white', fontSize: '18px', textDecoration: 'none', fontWeight: 500 }}>
            <Video fill="white" size={24} color="white" /> 
            Demo Video
          </a>
        </div>

        {/* Right Footer Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '200px' }}>
          <h4 style={{ fontSize: '32px', fontWeight: 600, color: 'white', marginBottom: '8px' }}>About us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '18px', fontWeight: 400, color: 'white' }}>
            <span>Shivam Saini</span>
            <span>Antra</span>
            <span>Pranavi Gupta</span>
            <span>Aryan Mittal</span>
          </div>
        </div>
        
      </div>

      {/* Copyright */}
      <div 
        style={{ 
          marginTop: '40px',
          textAlign: 'center', 
          fontSize: '14px', 
          fontWeight: 400,
          color: 'white', 
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}
      >
        MADE WITH ♥ BY CHATPATI LADIES
      </div>
    </footer>
  );
}
