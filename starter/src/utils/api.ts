import { Dish, RestaurantStats, RealTimeOccupancy } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Datos Mock
const MOCK_DISHES: Dish[] = [
  { id: 1, name: "Pizza Margherita", category: "Plato Fuerte", price: 12, stock: 15 },
  { id: 2, name: "Ensalada César", category: "Entrada", price: 8, stock: 5 },
  { id: 3, name: "Vino Tinto", category: "Bebida", price: 20, stock: 20 },
];

export const fetchDishes = async (signal?: AbortSignal): Promise<Dish[]> => {
  await delay(1500); // Simular latencia de red
  if (signal?.aborted) throw new Error('Fetch aborted');
  return MOCK_DISHES;
};

export const fetchStats = async (): Promise<RestaurantStats> => {
  await delay(800);
  return { totalDishes: 24, activeOrders: 8, revenueToday: 450.50 };
};

export const fetchOccupancy = async (): Promise<RealTimeOccupancy> => {
  // Generamos datos aleatorios para que el polling sea visible
  const occupied = Math.floor(Math.random() * 20);
  return {
    tablesOccupied: occupied,
    capacityPercentage: (occupied / 20) * 100,
    lastUpdated: new Date().toLocaleTimeString()
  };
};