import React from 'react';
import CircularGauge from '../components/CircularGauge';
import GlowBackground from '../components/GlowBackground';

export default function ResultsPage({ results }) {
  const approxTime = results?.approxDuration ? results.approxDuration.toFixed(4) : "0.000";
  const directTime = results?.directDuration ? results.directDuration.toFixed(4) : "0.000";
  const speedup = (results?.directDuration && results?.approxDuration) 
    ? (results.directDuration / results.approxDuration).toFixed(1) 
    : "10.0";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, position: 'relative', width: '100%', overflowY: 'auto' }}>
      <GlowBackground />
      
      {/* Main Content */}
      <div 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          padding: '40px',
          gap: '80px',
          flexWrap: 'wrap',
          position: 'relative',
          zIndex: 10
        }}
      >
        {/* Left Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div>
            <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '16px', fontWeight: 400, color: 'white', marginBottom: '8px' }}>With Quail</div>
            <div 
              style={{ 
                width: '220px', 
                height: '50px', 
                borderRadius: '8px', 
                background: '#1A1D2E', 
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                color: 'white',
                fontFamily: 'Unbounded, sans-serif',
                fontSize: '18px'
              }}
            >
              {approxTime} s
            </div>
          </div>
          
          <div>
            <div style={{ fontFamily: 'Unbounded, sans-serif', fontSize: '16px', fontWeight: 400, color: 'white', marginBottom: '8px' }}>Without Quail</div>
            <div 
              style={{ 
                width: '220px', 
                height: '50px', 
                borderRadius: '8px', 
                background: '#1A1D2E', 
                border: '1px solid rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                color: 'white',
                fontFamily: 'Unbounded, sans-serif',
                fontSize: '18px'
              }}
            >
              {directTime} s
            </div>
          </div>
        </div>

        {/* Center Panel (Gauges) */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          gap: '30px', 
          padding: '0 40px', 
          borderLeft: '1px solid rgba(255,255,255,0.1)', 
          borderRight: '1px solid rgba(255,255,255,0.1)' 
        }}>
          <CircularGauge value={results?.confidence || 90} label="Confidence" type="confidence" />
          <CircularGauge value={results?.error || 25} label="Error" type="error" />
        </div>

        {/* Right Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="script" style={{ fontSize: '36px', color: 'white', marginBottom: '16px' }}>
            Congratulations!
          </div>
          <div style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 300, fontSize: '16px', color: 'white', marginBottom: '8px' }}>
            You got your result
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
            <span style={{ 
              fontFamily: 'Unbounded, sans-serif', 
              fontWeight: 800, 
              fontSize: '72px', 
              color: 'white',
              textShadow: '0 0 20px rgba(76, 111, 255, 0.4), 0 0 40px rgba(76, 111, 255, 0.2)' 
            }}>{speedup}x</span>
            <span style={{ fontFamily: 'Unbounded, sans-serif', fontWeight: 400, fontSize: '20px', color: 'white' }}>faster</span>
          </div>
        </div>
      </div>

      {/* Table Section */}
      {(results?.columns?.length > 0 || results?.approxRows?.length > 0) && (
        <div style={{
          position: 'relative',
          zIndex: 10,
          margin: '0 auto 40px auto',
          width: '90%',
          maxWidth: '1200px',
          background: 'rgba(26, 29, 46, 0.7)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <h3 style={{
            fontFamily: 'Unbounded, sans-serif',
            color: 'white',
            margin: 0,
            fontSize: '20px'
          }}>
            Query Results <span style={{fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginLeft: '12px'}}>(Approximate)</span>
          </h3>

          {results?.executedSql && (
            <div style={{
              background: 'rgba(0,0,0,0.3)',
              padding: '16px',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '14px',
              color: '#8A9DF8',
              border: '1px solid rgba(76, 111, 255, 0.2)',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              marginTop: '4px'
            }}>
              <strong style={{color: 'white', fontFamily: 'Unbounded, sans-serif', fontSize: '12px', display: 'block', marginBottom: '8px', opacity: 0.7}}>ACTUAL EXECUTED QUERY:</strong>
              {results.executedSql}
            </div>
          )}

          <div style={{ overflowX: 'auto', overflowY: 'auto', maxHeight: '400px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', fontFamily: 'Unbounded, sans-serif' }}>
              <thead>
                <tr>
                  {results?.columns?.map((col, idx) => (
                    <th key={idx} style={{ 
                      textAlign: 'left', 
                      padding: '12px', 
                      borderBottom: '1px solid rgba(255,255,255,0.2)',
                      fontSize: '14px',
                      color: '#4C6FFF',
                      position: 'sticky',
                      top: 0,
                      background: '#1A1D2E',
                      zIndex: 2
                    }}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results?.approxRows?.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((val, colIndex) => (
                      <td key={colIndex} style={{ 
                        padding: '12px', 
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                        fontSize: '14px'
                      }}>
                        {val?.toString()}
                      </td>
                    ))}
                  </tr>
                ))}
                {(!results?.approxRows || results.approxRows.length === 0) && (
                  <tr>
                    <td colSpan={results?.columns?.length || 1} style={{ textAlign: 'center', padding: '24px', color: '#888' }}>
                      No results found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
