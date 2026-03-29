export interface Dish {
  id: number;
  name: string;
  category: "Entrada" | "Plato Fuerte" | "Postre" | "Bebida";
  price: number;
  stock: number;
}

export interface RestaurantStats {
  totalDishes: number;
  activeOrders: number;
  revenueToday: number;
}

export interface RealTimeOccupancy {
  tablesOccupied: number;
  capacityPercentage: number;
  lastUpdated: string;
}