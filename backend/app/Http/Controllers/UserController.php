<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class UserController extends Controller
{
    /**
     * Handle user registration.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function register(Request $request)
    {
        Log::debug($request->all());
        // Validate the request data
        request()->validate([
            'username' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'password_confirmation' => 'required|string|min:8',
        ]);

        // Create the user
        $user = User::create([
            'name' => request('username'),
            'email' => request('email'),
            'password' => bcrypt(request('password')),
        ]);

        // Optionally, you can log the user in after registration
        // Auth::login($user);
        // Handle registration logic here
        return response()->json(['message' => 'User registered successfully']);
    }

    /**
     * Handle user login.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function login()
    {
        request()->validate([
            'email' => 'required|string|email',
            'password' => 'required|string|min:8',
        ]);

        // Here you would typically check the credentials and log the user in
        // For example, using Auth::attempt() or similar methods
        if (Auth::attempt(['email' => request('email'), 'password' => request('password')])) {
            return response()->json(['message' => 'User logged in successfully']);
        }

        // If login fails, you can return an error response
        return response()->json(['error' => 'Unauthorized'], Response::HTTP_UNAUTHORIZED);
    }

    public function logout()
    {
        // Log the user out
        Auth::logout();

        // Optionally, you can invalidate the session or token here if you're using token-based authentication
        // For example, if using Laravel Sanctum, you might call:
        // auth()->user()->tokens()->delete();
        return response()->json(['message' => 'User logged out successfully']);
    }

    public function user()
    {
        // Return the authenticated user
        return response()->json(Auth::user());
    }
}
