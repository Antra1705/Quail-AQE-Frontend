import React from 'react';
import GlowBackground from '../components/GlowBackground';

export default function Landing({ setPage }) {
  return (
    <div className="page" style={{ position: 'relative' }}>
      <GlowBackground />
      
      <div 
        style={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center', 
          textAlign: 'center', 
          zIndex: 10,
          marginTop: '-5vh'
        }}
      >
        <h1 
          style={{ 
            fontFamily: 'Unbounded, sans-serif',
            fontSize: '48px', 
            fontWeight: 700, 
            lineHeight: 1.2, 
            marginBottom: '24px',
            color: 'white',
            maxWidth: '600px'
          }}
        >
          Approximate Query Engine for Faster SQL Insights
        </h1>
        
        <p 
          style={{ 
            fontFamily: 'Unbounded, sans-serif',
            fontWeight: 300,
            fontSize: '13px', 
            color: 'white', 
            maxWidth: '620px', 
            lineHeight: 1.8, 
            marginBottom: '40px' 
          }}
        >
          This platform allows you to run SQL queries on large datasets and get results almost instantly without waiting for full computation. Instead of processing every row, it works on a smaller sample of the data to estimate results like averages, counts, and totals. The system is designed to give you useful insights quickly while still maintaining reliability. Each result also includes an indication of how accurate it is, so you can make informed decisions with confidence.
        </p>
        
        <button 
          className="btn-primary" 
          style={{ fontSize: '14px', fontWeight: 500 }}
          onClick={() => setPage('query')}
        >
          Get Started →
        </button>
      </div>
    </div>
  );
}
