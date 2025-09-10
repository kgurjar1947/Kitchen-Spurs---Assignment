<?php

namespace App\Http\Controllers;

use App\Models\Restaurant;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RestaurantController extends Controller
{
    /**
     * Display a listing of restaurants with search, filter, and sort capabilities.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Restaurant::query();

        // Search functionality
        if ($request->has('search')) {
            $search = $request->get('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('cuisine', 'LIKE', "%{$search}%")
                  ->orWhere('location', 'LIKE', "%{$search}%");
            });
        }

        // Filter by cuisine
        if ($request->has('cuisine')) {
            $query->where('cuisine', $request->get('cuisine'));
        }

        // Filter by location
        if ($request->has('location')) {
            $query->where('location', $request->get('location'));
        }

        // Filter by rating range
        if ($request->has('min_rating')) {
            $query->where('rating', '>=', $request->get('min_rating'));
        }
        if ($request->has('max_rating')) {
            $query->where('rating', '<=', $request->get('max_rating'));
        }

        // Sorting
        $sortBy = $request->get('sort_by', 'name');
        $sortOrder = $request->get('sort_order', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // Pagination
        $perPage = $request->get('per_page', 10);
        $restaurants = $query->paginate($perPage);

        return response()->json($restaurants);
    }

    /**
     * Display the specified restaurant.
     */
    public function show(string $id): JsonResponse
    {
        $restaurant = Restaurant::with('orders')->findOrFail($id);
        return response()->json($restaurant);
    }

    /**
     * Get unique cuisines for filtering.
     */
    public function cuisines(): JsonResponse
    {
        $cuisines = Restaurant::distinct()->pluck('cuisine');
        return response()->json($cuisines);
    }

    /**
     * Get unique locations for filtering.
     */
    public function locations(): JsonResponse
    {
        $locations = Restaurant::distinct()->pluck('location');
        return response()->json($locations);
    }
}
