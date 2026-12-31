<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    /**
     * Self-registration for members. Role is always forced to 'user' for security.
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:100',
            'email'    => 'required|email|max:150|unique:users,email',
            'division' => 'nullable|in:Valorant,MLBB,Caster,Umum',
            'password' => 'required|string|min:6|confirmed',
        ], [
            'name.required'      => 'Nama lengkap wajib diisi.',
            'email.required'     => 'Email wajib diisi.',
            'email.email'        => 'Format email tidak valid.',
            'email.unique'       => 'Email sudah terdaftar. Silakan gunakan email lain atau login.',
            'division.in'        => 'Divisi tidak valid.',
            'password.required'  => 'Password wajib diisi.',
            'password.min'       => 'Password minimal 6 karakter.',
            'password.confirmed' => 'Konfirmasi password tidak cocok.',
        ]);

        $user = User::create([
            'name'     => $validated['name'],
            'email'    => strtolower($validated['email']),
            'password' => Hash::make($validated['password']),
            'role'     => 'user',
            'division' => $validated['division'] ?? 'Umum',
        ]);

        /** @var mixed $guard */
        $guard = auth('api');
        $token = $guard->login($user);

        return response()->json([
            'message'      => 'Registrasi berhasil! Selamat datang di Cyber Esport UKM.',
            'access_token' => $token,
            'token_type'   => 'bearer',
            'expires_in'   => $guard->factory()->getTTL() * 60,
            'user'         => $user,
        ], 201);
    }

    /**
     * Login for both 'admin' and 'user' roles.
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ], [
            'email.required'    => 'Email wajib diisi.',
            'email.email'       => 'Format email tidak valid.',
            'password.required' => 'Password wajib diisi.',
        ]);

        $credentials['email'] = strtolower($credentials['email']);

        /** @var mixed $guard */
        $guard = auth('api');

        if (! $token = $guard->attempt($credentials)) {
            return response()->json([
                'message' => 'Email atau password salah.',
            ], 401);
        }

        return $this->respondWithToken($token);
    }

    public function me()
    {
        /** @var mixed $guard */
        $guard = auth('api');

        return response()->json([
            'user' => $guard->user(),
        ]);
    }

    /**
     * Update current authenticated user's profile (role cannot be self-changed).
     */
    public function updateProfile(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = auth('api')->user();

        $validated = $request->validate([
            'name'             => 'required|string|max:100',
            'division'         => 'nullable|in:Valorant,MLBB,Caster,Umum',
            'current_password' => 'nullable|required_with:new_password|string',
            'new_password'     => 'nullable|string|min:6|confirmed',
        ], [
            'name.required'                  => 'Nama lengkap wajib diisi.',
            'division.in'                    => 'Divisi harus Valorant, MLBB, Caster, atau Umum.',
            'current_password.required_with' => 'Password saat ini wajib diisi untuk mengganti password.',
            'new_password.min'               => 'Password baru minimal 6 karakter.',
            'new_password.confirmed'         => 'Konfirmasi password baru tidak cocok.',
        ]);

        if (! empty($validated['new_password'])) {
            if (! Hash::check($validated['current_password'], $user->password)) {
                return response()->json([
                    'message' => 'Password saat ini tidak sesuai.',
                ], 422);
            }
            $user->password = Hash::make($validated['new_password']);
        }

        $user->name = $validated['name'];
        if (array_key_exists('division', $validated) && ! empty($validated['division'])) {
            $user->division = $validated['division'];
        }
        $user->save();

        return response()->json([
            'message' => 'Profil berhasil diperbarui.',
            'user'    => $user,
        ]);
    }

    public function logout()
    {
        /** @var mixed $guard */
        $guard = auth('api');
        $guard->logout();

        return response()->json([
            'message' => 'Berhasil logout.',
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
