<?php

use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\AnalyticsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Restaurant routes
Route::apiResource('restaurants', RestaurantController::class)->only(['index', 'show']);
Route::get('restaurants-cuisines', [RestaurantController::class, 'cuisines']);
Route::get('restaurants-locations', [RestaurantController::class, 'locations']);

// Analytics routes
Route::get('analytics/summary', [AnalyticsController::class, 'summary']);
Route::get('analytics/top-restaurants', [AnalyticsController::class, 'topRestaurantsByRevenue']);
Route::get('analytics/hourly-distribution', [AnalyticsController::class, 'hourlyDistribution']);
Route::get('analytics/restaurant/{restaurantId}/trends', [AnalyticsController::class, 'restaurantTrends']);
