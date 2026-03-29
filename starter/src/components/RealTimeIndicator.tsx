import React, { useEffect, useState } from 'react';
import { RealTimeOccupancy } from '../types';
import { fetchOccupancy } from '../utils/api';

export const RealTimeIndicator: React.FC = () => {
  const [data, setData] = useState<RealTimeOccupancy | null>(null);

  useEffect(() => {
    const update = async () => {
      const res = await fetchOccupancy();
      setData(res);
    };

    update(); // Llamada inicial
    const intervalId = setInterval(update, 5000); // Cada 5 segundos

    return () => clearInterval(intervalId); // LIMPIEZA CRÍTICA
  }, []);

  return (
    <div className="real-time-box">
      <h4>📍 Ocupación en Vivo</h4>
      {data && (
        <>
          <p>Mesas Ocupadas: {data.tablesOccupied}</p>
          <div className="progress-bar">
            <div style={{ width: `${data.capacityPercentage}%` }}></div>
          </div>
          <small>Última actualización: {data.lastUpdated}</small>
        </>
      )}
    </div>
  );
};