<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name'    => 'Cyber Esport UKM API',
        'version' => '2.0.0',
        'status'  => 'running',
        'docs'    => [
            'health'    => '/api/health',
            'programs'  => '/api/programs',
            'schedules' => '/api/schedules',
            'login'     => 'POST /api/login',
            'register'  => 'POST /api/register',
        ],
    ]);
});
