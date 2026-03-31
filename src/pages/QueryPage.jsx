import React, { useState, useEffect } from 'react';
import GlowBackground from '../components/GlowBackground';

export default function QueryPage({ setPage, setQueryResults }) {
  const [greeting, setGreeting] = useState('Good Afternoon');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [userConfidence, setUserConfidence] = useState(95);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const handleExecute = async () => {
    if (!query.trim()) return;

    const confValue = Number(userConfidence);
    if (isNaN(confValue) || confValue < 90 || confValue > 99.9) {
      alert("Confidence value must be between 90.0% and 99.9%. 100% confidence mathematically requires an exact, non-sampled query.");
      return;
    }

    if (confValue > 99) {
      const proceed = window.confirm(
        `High Confidence Warning\n\nYou requested ${confValue}% confidence, which is above 99%.\n\nAt this level, Quail needs a very large sample to achieve the accuracy you want, making it slower and less efficient than a direct query.\n\nFor confidence > 99.3%, direct querying will give you exact results faster.\n\nDo you still want to run the approximate query?`
      );
      if (!proceed) return;
    }

    setLoading(true);
    try {
      // Direct Query
      const directResponse = await fetch('http://localhost:8000/query/direct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query })
      });
      const directData = await directResponse.json();

      // Approximate Query
      const approxResponse = await fetch('http://localhost:8000/query/approximation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: query, confidence_level: confValue / 100.0 })
      });
      const approxData = await approxResponse.json();

      let calculatedError = 5.0;
      let calculatedConfidence = 95.0;
      if (approxData.response?.confidence) {
        calculatedConfidence = (approxData.response.confidence.confidence_level || 0.95) * 100;
        if (approxData.response.confidence.metrics?.length > 0) {
          const relHalfWidth = approxData.response.confidence.metrics[0].rel_half_width;
          if (typeof relHalfWidth === 'number' && !isNaN(relHalfWidth)) {
            calculatedError = Math.min(relHalfWidth * 100, 100);
          }
        }
      }

      setQueryResults({
        directDuration: directData.duration_s || 0.0001,
        approxDuration: approxData.duration_s || 0.0001,
        confidence: calculatedConfidence,
        error: calculatedError,
        directRows: directData.response?.rows || [],
        approxRows: approxData.response?.rows || [],
        columns: approxData.response?.columns || directData.response?.columns || [],
        executedSql: approxData.response?.executed_sql || directData.response?.executed_sql
      });

      setPage('results');
    } catch (error) {
      console.error('Error executing query:', error);
      alert('Failed to execute query. Check backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ position: 'relative' }}>
      <GlowBackground variant="query" />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          marginTop: '-10vh'
        }}
      >
        <div style={{ position: 'relative', marginBottom: '40px' }}>
          <h2
            className="script"
            style={{
              fontSize: '52px',
              color: 'white',
              fontStyle: 'italic',
              textAlign: 'center',
              position: 'relative',
              zIndex: 1
            }}
          >
            {greeting}, User
          </h2>
        </div>

        <textarea
          placeholder="Type Your Query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: '420px',
            height: '180px',
            borderRadius: '16px',
            background: '#1A1D2E',
            border: '1px solid rgba(76, 111, 255, 0.5)',
            padding: '24px',
            color: 'white',
            fontFamily: 'Unbounded, sans-serif',
            fontSize: '16px',
            resize: 'none',
            outline: 'none',
            marginBottom: '20px',
            textAlign: 'left'
          }}
        ></textarea>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '30px' }}>
          <label style={{ color: 'white', fontFamily: 'Unbounded, sans-serif', fontSize: '14px' }}>Target Confidence (%):</label>
          <input
            type="number"
            min="90"
            max="99.9"
            step="0.1"
            value={userConfidence}
            onChange={(e) => setUserConfidence(e.target.value)}
            style={{
              width: '80px',
              background: '#1A1D2E',
              border: '1px solid rgba(76, 111, 255, 0.5)',
              borderRadius: '8px',
              padding: '8px',
              color: 'white',
              fontFamily: 'Unbounded, sans-serif',
              textAlign: 'center',
              outline: 'none'
            }}
          />
        </div>

        <button
          className="btn-primary"
          style={{ width: '140px', fontWeight: 500, background: 'transparent' }}
          onClick={handleExecute}
          disabled={loading}
        >
          {loading ? 'Running...' : 'Execute'}
        </button>
      </div>
    </div>
  );
}
