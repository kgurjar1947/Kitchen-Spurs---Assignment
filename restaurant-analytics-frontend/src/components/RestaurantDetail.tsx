'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Restaurant, RestaurantTrends, getRestaurantTrends } from '@/lib/api';

interface RestaurantDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
}

export default function RestaurantDetail({ restaurant, onBack }: RestaurantDetailProps) {
  const [trends, setTrends] = useState<RestaurantTrends | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('2025-06-22');
  const [endDate, setEndDate] = useState('2025-06-28');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [startHour, setStartHour] = useState('');
  const [endHour, setEndHour] = useState('');

  const [appliedFilters, setAppliedFilters] = useState({
    startDate: '2025-06-22',
    endDate: '2025-06-28',
    minAmount: '',
    maxAmount: '',
    startHour: '',
    endHour: ''
  });

  useEffect(() => {
    fetchTrends();
  }, [restaurant.id, appliedFilters]);

  const applyFilters = () => {
    setAppliedFilters({
      startDate,
      endDate,
      minAmount,
      maxAmount,
      startHour,
      endHour
    });
  };

  const resetFilters = () => {
    setStartDate('2025-06-22');
    setEndDate('2025-06-28');
    setMinAmount('');
    setMaxAmount('');
    setStartHour('');
    setEndHour('');
    setAppliedFilters({
      startDate: '2025-06-22',
      endDate: '2025-06-28',
      minAmount: '',
      maxAmount: '',
      startHour: '',
      endHour: ''
    });
  };

  const fetchTrends = async () => {
    setLoading(true);
    try {
      const params: any = {
        start_date: appliedFilters.startDate,
        end_date: appliedFilters.endDate,
      };

      if (appliedFilters.minAmount) params.min_amount = parseFloat(appliedFilters.minAmount);
      if (appliedFilters.maxAmount) params.max_amount = parseFloat(appliedFilters.maxAmount);
      if (appliedFilters.startHour) params.start_hour = parseInt(appliedFilters.startHour);
      if (appliedFilters.endHour) params.end_hour = parseInt(appliedFilters.endHour);

      const data = await getRestaurantTrends(restaurant.id, params);
      setTrends(data);
    } catch (error) {
      console.error('Error fetching trends:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => `₹${value.toFixed(2)}`;
  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString();

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{restaurant.name}</h2>
          <p className="text-gray-600">{restaurant.cuisine} • {restaurant.location}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Min Amount</label>
          <input
            type="number"
            placeholder="₹0"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Amount</label>
          <input
            type="number"
            placeholder="₹1000"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Hour</label>
          <input
            type="number"
            placeholder="0"
            value={startHour}
            onChange={(e) => setStartHour(e.target.value)}
            min="0"
            max="23"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Hour</label>
          <input
            type="number"
            placeholder="23"
            value={endHour}
            onChange={(e) => setEndHour(e.target.value)}
            min="0"
            max="23"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-black"
          />
        </div>
        
        {/* Filter Action Buttons */}
        <div className="col-span-full flex gap-3 mt-4">
          <button
            onClick={applyFilters}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Apply Filters
          </button>
          <button
            onClick={resetFilters}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Reset
          </button>
        </div>
      </div>

      {trends && (
        <div className="space-y-8">
          {/* Daily Orders Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-800">Daily Orders Count</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends.daily_orders}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="order_date" 
                  tickFormatter={formatDate}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={formatDate}
                  formatter={(value) => [value, 'Orders']}
                />
                <Line 
                  type="monotone" 
                  dataKey="order_count" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Revenue Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">Daily Revenue</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends.daily_revenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="order_date" 
                  tickFormatter={formatDate}
                />
                <YAxis tickFormatter={formatCurrency} />
                <Tooltip 
                  labelFormatter={formatDate}
                  formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
                />
                <Line 
                  type="monotone" 
                  dataKey="total_revenue" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  dot={{ fill: '#10B981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Average Order Value Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-800">Average Order Value</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends.avg_order_value}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="order_date" 
                  tickFormatter={formatDate}
                />
                <YAxis tickFormatter={formatCurrency} />
                <Tooltip 
                  labelFormatter={formatDate}
                  formatter={(value) => [formatCurrency(Number(value)), 'Avg Order Value']}
                />
                <Line 
                  type="monotone" 
                  dataKey="avg_order_value" 
                  stroke="#8B5CF6" 
                  strokeWidth={2}
                  dot={{ fill: '#8B5CF6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Peak Hours Chart */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-800">Peak Order Hours by Day</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trends.peak_hours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="order_date" 
                  tickFormatter={formatDate}
                />
                <YAxis 
                  label={{ value: 'Hour (24h format)', angle: -90, position: 'insideLeft' }}
                  domain={[0, 23]}
                />
                <Tooltip 
                  labelFormatter={formatDate}
                  formatter={(value, name) => [`${value}:00`, 'Peak Hour']}
                />
                <Bar 
                  dataKey="hour" 
                  fill="#F59E0B"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
