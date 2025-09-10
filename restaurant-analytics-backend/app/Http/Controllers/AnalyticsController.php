<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Restaurant;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AnalyticsController extends Controller
{
    /**
     * Get order trends for a specific restaurant within a date range.
     */
    public function restaurantTrends(Request $request, $restaurantId): JsonResponse
    {
        $startDate = $request->get('start_date', Carbon::now()->subDays(7)->toDateString());
        $endDate = $request->get('end_date', Carbon::now()->toDateString());

        $query = Order::where('restaurant_id', $restaurantId)
            ->whereBetween('order_date', [$startDate, $endDate]);

        // Apply additional filters
        if ($request->has('min_amount')) {
            $query->where('amount', '>=', $request->get('min_amount'));
        }
        if ($request->has('max_amount')) {
            $query->where('amount', '<=', $request->get('max_amount'));
        }
        if ($request->has('start_hour') && $request->has('end_hour')) {
            $query->whereTime('order_time', '>=', $request->get('start_hour') . ':00:00')
                  ->whereTime('order_time', '<=', $request->get('end_hour') . ':59:59');
        }

        // Daily Orders Count
        $dailyOrders = $query->select(
            'order_date',
            DB::raw('COUNT(*) as order_count')
        )->groupBy('order_date')->get();

        // Daily Revenue
        $dailyRevenue = $query->select(
            'order_date',
            DB::raw('SUM(amount) as total_revenue')
        )->groupBy('order_date')->get();

        // Average Order Value per day
        $avgOrderValue = $query->select(
            'order_date',
            DB::raw('AVG(amount) as avg_order_value')
        )->groupBy('order_date')->get();

        // Peak Order Hour per day
        $peakHours = $query->select(
            'order_date',
            DB::raw('HOUR(order_time) as hour'),
            DB::raw('COUNT(*) as order_count')
        )->groupBy('order_date', 'hour')
        ->get()
        ->groupBy('order_date')
        ->map(function ($dayOrders) {
            return $dayOrders->sortByDesc('order_count')->first();
        });

        return response()->json([
            'daily_orders' => $dailyOrders,
            'daily_revenue' => $dailyRevenue,
            'avg_order_value' => $avgOrderValue,
            'peak_hours' => $peakHours->values()
        ]);
    }

    /**
     * Get top 3 restaurants by revenue for a given date range.
     */
    public function topRestaurantsByRevenue(Request $request): JsonResponse
    {
        $startDate = $request->get('start_date', Carbon::now()->subDays(7)->toDateString());
        $endDate = $request->get('end_date', Carbon::now()->toDateString());

        $topRestaurants = Restaurant::select([
                'restaurants.id',
                'restaurants.name',
                'restaurants.cuisine',
                'restaurants.location',
                'restaurants.rating',
                'restaurants.phone',
                'restaurants.address',
                'restaurants.created_at',
                'restaurants.updated_at'
            ])
            ->selectRaw('SUM(orders.amount) as total_revenue')
            ->selectRaw('COUNT(orders.id) as total_orders')
            ->selectRaw('AVG(orders.amount) as avg_order_value')
            ->join('orders', 'restaurants.id', '=', 'orders.restaurant_id')
            ->whereBetween('orders.order_date', [$startDate, $endDate]);

        // Apply filters
        if ($request->has('min_amount')) {
            $topRestaurants->where('orders.amount', '>=', $request->get('min_amount'));
        }
        if ($request->has('max_amount')) {
            $topRestaurants->where('orders.amount', '<=', $request->get('max_amount'));
        }

        $topRestaurants = $topRestaurants
            ->groupBy([
                'restaurants.id',
                'restaurants.name',
                'restaurants.cuisine',
                'restaurants.location',
                'restaurants.rating',
                'restaurants.phone',
                'restaurants.address',
                'restaurants.created_at',
                'restaurants.updated_at'
            ])
            ->orderByDesc('total_revenue')
            ->limit(3)
            ->get();

        return response()->json($topRestaurants);
    }

    /**
     * Get overall analytics summary.
     */
    public function summary(Request $request): JsonResponse
    {
        $startDate = $request->get('start_date', Carbon::now()->subDays(7)->toDateString());
        $endDate = $request->get('end_date', Carbon::now()->toDateString());

        $query = Order::whereBetween('order_date', [$startDate, $endDate]);

        $totalOrders = $query->count();
        $totalRevenue = $query->sum('amount');
        $avgOrderValue = $query->avg('amount');
        $totalRestaurants = Restaurant::count();

        // Orders by cuisine
        $ordersByCuisine = Restaurant::select('cuisine')
            ->selectRaw('COUNT(orders.id) as order_count')
            ->selectRaw('SUM(orders.amount) as revenue')
            ->join('orders', 'restaurants.id', '=', 'orders.restaurant_id')
            ->whereBetween('orders.order_date', [$startDate, $endDate])
            ->groupBy('cuisine')
            ->get();

        return response()->json([
            'total_orders' => $totalOrders,
            'total_revenue' => round($totalRevenue, 2),
            'avg_order_value' => round($avgOrderValue, 2),
            'total_restaurants' => $totalRestaurants,
            'orders_by_cuisine' => $ordersByCuisine
        ]);
    }

    /**
     * Get hourly order distribution.
     */
    public function hourlyDistribution(Request $request): JsonResponse
    {
        $startDate = $request->get('start_date', Carbon::now()->subDays(7)->toDateString());
        $endDate = $request->get('end_date', Carbon::now()->toDateString());

        $hourlyData = Order::select(
            DB::raw('HOUR(order_time) as hour'),
            DB::raw('COUNT(*) as order_count'),
            DB::raw('SUM(amount) as revenue')
        )
        ->whereBetween('order_date', [$startDate, $endDate])
        ->groupBy('hour')
        ->orderBy('hour')
        ->get();

        return response()->json($hourlyData);
    }
}
