import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';

interface DataPoint {
  label: string;
  value: number;
}

const App: React.FC = () => {
  const [data, setData] = useState<DataPoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate API call to an AI backend for data
        const response = await new Promise<DataPoint[]>((resolve) => {
          setTimeout(() => {
            const mockData: DataPoint[] = [
              { label: 'Category A', value: Math.floor(Math.random() * 100) },
              { label: 'Category B', value: Math.floor(Math.random() * 100) },
              { label: 'Category C', value: Math.floor(Math.random() * 100) },
              { label: 'Category D', value: Math.floor(Math.random() * 100) },
              { label: 'Category E', value: Math.floor(Math.random() * 100) },
            ];
            resolve(mockData);
          }, 1500);
        });
        setData(response);
      } catch (err) {
        setError('Failed to fetch data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh data every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>AI-Powered Data Visualization Dashboard</h1>
      </header>
      <main className="App-main">
        {loading && <p>Loading data...</p>}
        {error && <p className="error-message">Error: {error}</p>}
        {!loading && !error && data.length > 0 && (
          <Dashboard data={data} title="Real-time Data Insights" />
        )}
        {!loading && !error && data.length === 0 && (
          <p>No data available to display.</p>
        )}
      </main>
      <footer className="App-footer">
        <p>&copy; 2024 AI Data Viz</p>
      </footer>
    </div>
  );
};


export default App;
