<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        /** @var mixed $guard */
        $guard = auth('api');

        if (! $token = $guard->attempt($credentials)) {
            return response()->json([
                'error' => 'Unauthorized: Email atau password salah.'
            ], 401);
        }

        // Validasi role khusus Pengurus di sisi backend
        $user = $guard->user();
        if (! $user || $user->role !== 'pengurus') {
            $guard->logout();
            return response()->json([
                'error' => 'Akses ditolak. Portal ini khusus untuk Pengurus.'
            ], 403);
        }

        return $this->respondWithToken($token);
    }

    public function me()
    {
        /** @var mixed $guard */
        $guard = auth('api');

        return response()->json($guard->user());
    }

    public function logout()
    {
        /** @var mixed $guard */
        $guard = auth('api');
        $guard->logout();

        return response()->json([
            'message' => 'Berhasil logout dari sesi JWT.'
        ]);
    }

    public function refresh()
    {
        /** @var mixed $guard */
        $guard = auth('api');

        return $this->respondWithToken($guard->refresh());
    }

    protected function respondWithToken($token)
    {
        /** @var mixed $guard */
        $guard = auth('api');

        return response()->json([
            'access_token' => $token,
            'token_type'   => 'bearer',
            'expires_in'   => $guard->factory()->getTTL() * 60,
            'user'         => $guard->user(),
        ]);
    }
}
