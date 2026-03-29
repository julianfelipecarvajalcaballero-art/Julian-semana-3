import React, { useEffect, useState } from 'react';
import { Dish } from '../types';
import { fetchDishes } from '../utils/api';

export const ItemList: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchDishes(controller.signal);
        setDishes(data);
        setError(null);
      } catch (err: any) {
        if (err.name !== 'AbortError') setError("Error al cargar el menú");
      } finally {
        setLoading(false);
      }
    };

    loadData();
    return () => controller.abort(); // Limpieza: cancela la petición si el usuario se va
  }, []);

  if (loading) return <div className="loader">⏲️ Cargando menú...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="item-list">
      <h3>📋 Inventario de Cocina</h3>
      <ul>
        {dishes.map(dish => (
          <li key={dish.id}>
            {dish.name} - <strong>Stock: {dish.stock}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};