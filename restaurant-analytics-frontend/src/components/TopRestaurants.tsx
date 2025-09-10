'use client';

import { useState, useEffect } from 'react';
import { Trophy, DollarSign, ShoppingBag, TrendingUp } from 'lucide-react';
import { TopRestaurant, getTopRestaurants } from '@/lib/api';

interface TopRestaurantsProps {
  startDate: string;
  endDate: string;
  minAmount?: string;
  maxAmount?: string;
}

export default function TopRestaurants({ startDate, endDate, minAmount, maxAmount }: TopRestaurantsProps) {
  const [topRestaurants, setTopRestaurants] = useState<TopRestaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopRestaurants();
  }, [startDate, endDate, minAmount, maxAmount]);

  const fetchTopRestaurants = async () => {
    setLoading(true);
    try {
      const params: any = {
        start_date: startDate,
        end_date: endDate,
      };

      if (minAmount) params.min_amount = parseFloat(minAmount);
      if (maxAmount) params.max_amount = parseFloat(maxAmount);

      const data = await getTopRestaurants(params);
      setTopRestaurants(data);
    } catch (error) {
      console.error('Error fetching top restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    return `₹${numValue.toFixed(2)}`;
  };

  const getTrophyColor = (index: number) => {
    switch (index) {
      case 0: return 'text-yellow-500';
      case 1: return 'text-gray-400';
      case 2: return 'text-amber-600';
      default: return 'text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Top 3 Restaurants by Revenue</h3>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-6 h-6 text-yellow-500" />
        <h3 className="text-lg font-semibold text-gray-800">Top 3 Restaurants by Revenue</h3>
      </div>

      <div className="space-y-4">
        {topRestaurants.map((restaurant, index) => (
          <div
            key={restaurant.id}
            className={`p-4 rounded-lg border-2 ${
              index === 0 
                ? 'border-yellow-200 bg-yellow-50' 
                : index === 1 
                ? 'border-gray-200 bg-gray-50' 
                : 'border-amber-200 bg-amber-50'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Trophy className={`w-8 h-8 ${getTrophyColor(index)}`} />
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    #{index + 1} {restaurant.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {restaurant.cuisine} • {restaurant.location}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(restaurant.total_revenue)}
                </div>
                <div className="text-sm text-gray-500">Total Revenue</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-blue-600" />
                <div>
                  <div className="text-lg font-semibold text-gray-800">
                    {restaurant.total_orders}
                  </div>
                  <div className="text-xs text-gray-500">Total Orders</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <div>
                  <div className="text-lg font-semibold text-gray-800">
                    {formatCurrency(restaurant.avg_order_value)}
                  </div>
                  <div className="text-xs text-gray-500">Avg Order Value</div>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Rating: {restaurant.rating}/5</span>
                <span className="text-gray-600">{restaurant.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {topRestaurants.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Trophy className="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>No restaurants found for the selected criteria.</p>
        </div>
      )}
    </div>
  );
}
