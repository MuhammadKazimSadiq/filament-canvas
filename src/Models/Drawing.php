<?php

namespace MuhammadKazimSadiq\FilamentCanvas\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Drawing extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'data',
    ];

    protected $casts = [
        'data' => 'array',
    ];
}
