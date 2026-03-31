import { useState } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import QueryPage from './pages/QueryPage';
import ResultsPage from './pages/ResultsPage';
import Footer from './components/Footer';

function App() {
  const [page, setPage] = useState('landing');
  const [queryResults, setQueryResults] = useState(null);

  return (
    <div className="app-container">
      <Navbar setPage={setPage} />
      
      {page === 'landing' && <Landing setPage={setPage} />}
      {page === 'query' && <QueryPage setPage={setPage} setQueryResults={setQueryResults} />}
      {page === 'results' && <ResultsPage results={queryResults} />}
      
      {page !== 'query' && <Footer />}
    </div>
  );
}

export default App;
