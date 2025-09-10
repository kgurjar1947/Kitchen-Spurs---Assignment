<?php

namespace Database\Seeders;

use App\Models\Order;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OrderSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $orders = json_decode(file_get_contents(base_path('../orders.json')), true);
        
        foreach ($orders as $order) {
            // Transform the new JSON structure to match our database schema
            $orderData = [
                'id' => $order['id'],
                'restaurant_id' => $order['restaurant_id'],
                'amount' => $order['order_amount'],
                'order_date' => date('Y-m-d', strtotime($order['order_time'])),
                'order_time' => date('H:i:s', strtotime($order['order_time'])),
                'items' => json_encode(['Order Item']), // Default items since not provided
                'customer_id' => 1000 + $order['id'], // Generate customer IDs
            ];
            
            Order::create($orderData);
        }
    }
}
