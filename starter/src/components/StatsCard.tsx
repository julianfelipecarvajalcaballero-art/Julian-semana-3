import React, { useEffect, useState } from 'react';
import { fetchStats } from '../utils/api';

export const StatsCard: React.FC = () => {
  const [total, setTotal] = useState(0);
  const [orders, setOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);

  // Efecto 1: Total de productos
  useEffect(() => {
    fetchStats().then(data => setTotal(data.totalDishes));
  }, []);

  // Efecto 2: Órdenes activas
  useEffect(() => {
    fetchStats().then(data => setOrders(data.activeOrders));
  }, []);

  // Efecto 3: Ingresos (independiente)
  useEffect(() => {
    fetchStats().then(data => setRevenue(data.revenueToday));
  }, []);

  return (
    <div className="stats-grid">
      <div className="stat-item"><h4>Platos</h4><p>{total}</p></div>
      <div className="stat-item"><h4>Pedidos</h4><p>{orders}</p></div>
      <div className="stat-item"><h4>Ventas Hoy</h4><p>${revenue}</p></div>
    </div>
  );
};