import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  phone: string;
  address: string;
  created_at?: string;
  updated_at?: string;
}

export interface Order {
  id: number;
  restaurant_id: number;
  order_date: string;
  order_time: string;
  amount: number;
  items: string[];
  customer_id: number;
  created_at?: string;
  updated_at?: string;
}

export interface RestaurantTrends {
  daily_orders: Array<{ order_date: string; order_count: number }>;
  daily_revenue: Array<{ order_date: string; total_revenue: number }>;
  avg_order_value: Array<{ order_date: string; avg_order_value: number }>;
  peak_hours: Array<{ order_date: string; hour: number; order_count: number }>;
}

export interface TopRestaurant extends Restaurant {
  total_revenue: number;
  total_orders: number;
  avg_order_value: number;
}

export interface AnalyticsSummary {
  total_orders: number;
  total_revenue: number;
  avg_order_value: number;
  total_restaurants: number;
  orders_by_cuisine: Array<{ cuisine: string; order_count: number; revenue: number }>;
}

export const getRestaurants = async (params?: {
  search?: string;
  cuisine?: string;
  location?: string;
  min_rating?: number;
  max_rating?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  per_page?: number;
  page?: number;
}) => {
  const response = await api.get('/restaurants', { params });
  return response.data;
};

export const getRestaurant = async (id: number) => {
  const response = await api.get(`/restaurants/${id}`);
  return response.data;
};

export const getCuisines = async () => {
  const response = await api.get('/restaurants-cuisines');
  return response.data;
};

export const getLocations = async () => {
  const response = await api.get('/restaurants-locations');
  return response.data;
};

export const getAnalyticsSummary = async (params?: {
  start_date?: string;
  end_date?: string;
}) => {
  const response = await api.get('/analytics/summary', { params });
  return response.data;
};

export const getTopRestaurants = async (params?: {
  start_date?: string;
  end_date?: string;
  min_amount?: number;
  max_amount?: number;
}) => {
  const response = await api.get('/analytics/top-restaurants', { params });
  return response.data;
};

export const getRestaurantTrends = async (restaurantId: number, params?: {
  start_date?: string;
  end_date?: string;
  min_amount?: number;
  max_amount?: number;
  start_hour?: number;
  end_hour?: number;
}) => {
  const response = await api.get(`/analytics/restaurant/${restaurantId}/trends`, { params });
  return response.data;
};

export const getHourlyDistribution = async (params?: {
  start_date?: string;
  end_date?: string;
}) => {
  const response = await api.get('/analytics/hourly-distribution', { params });
  return response.data;
};

export default api;
