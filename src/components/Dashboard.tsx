import React, { useState, useEffect } from 'react';
import Chart from './Chart';
import { aiSuggestVisualization } from '../services/aiService';
import { processData } from '../utils/dataProcessor';

interface DataPoint {
  [key: string]: any;
}

const Dashboard: React.FC = () => {
  const [rawData, setRawData] = useState<string | null>(null);
  const [processedData, setProcessedData] = useState<DataPoint[]>([]);
  const [suggestedChartType, setSuggestedChartType] = useState<string | null>(null);

  useEffect(() => {
    if (rawData) {
      const parsedData = processData(rawData);
      setProcessedData(parsedData);
      const suggestion = aiSuggestVisualization(parsedData);
      setSuggestedChartType(suggestion);
    }
  }, [rawData]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setRawData(e.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>Upload Data</h2>
      <input type="file" accept=".csv,.json" onChange={handleFileUpload} />

      {processedData.length > 0 && (
        <div className="data-preview">
          <h3>Data Preview ({processedData.length} rows)</h3>
          {suggestedChartType && (
            <p>AI Suggestion: <strong>{suggestedChartType}</strong></p>
          )}
          <div className="chart-area">
            {/* Render suggested chart or allow user to select */}
            <Chart data={processedData} chartType={suggestedChartType || "bar"} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
