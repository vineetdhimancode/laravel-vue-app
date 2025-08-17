<?php

use App\Http\Controllers\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/sanctum/csrf-cookie', function (Request $request) {
    return response()->noContent();
});

Route::get('/', function () {
    return view('welcome');
});

// Route::middleware([])->post('/register', [RegisterController::class, 'store']);
Route::middleware([])->post('/register', [UserController::class, 'register']);
Route::middleware([])->post('/login', [UserController::class, 'login']);

Route::middleware(['auth:sanctum'])->group(function () {
    // Define your authenticated routes here
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

});

Route::middleware([])->post('/logout', [UserController::class, 'logout']);



