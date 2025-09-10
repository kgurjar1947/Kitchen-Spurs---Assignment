<?php

namespace Database\Seeders;

use App\Models\Restaurant;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RestaurantSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $restaurants = json_decode(file_get_contents(base_path('../restaurants.json')), true);
        
        foreach ($restaurants as $restaurant) {
            // Add missing fields for the new restaurant data
            $restaurantData = [
                'id' => $restaurant['id'],
                'name' => $restaurant['name'],
                'cuisine' => $restaurant['cuisine'],
                'location' => $restaurant['location'],
                'rating' => '4.5', // Default rating since not provided
                'phone' => '+91-' . str_pad($restaurant['id'], 10, '0', STR_PAD_LEFT), // Generate phone
                'address' => $restaurant['location'] . ', India', // Generate address
            ];
            
            Restaurant::create($restaurantData);
        }
    }
}
