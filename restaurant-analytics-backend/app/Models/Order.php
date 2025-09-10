<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Order extends Model
{
    protected $fillable = [
        'restaurant_id',
        'order_date',
        'order_time',
        'amount',
        'items',
        'customer_id'
    ];

    protected $casts = [
        'items' => 'array',
        'order_date' => 'date',
        'order_time' => 'datetime:H:i:s',
        'amount' => 'decimal:2'
    ];

    public function restaurant(): BelongsTo
    {
        return $this->belongsTo(Restaurant::class);
    }
}
