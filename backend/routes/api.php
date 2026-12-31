<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\ScheduleController;

// =========================================================
// PUBLIC ROUTES (Dapat diakses Tamu, User, & Admin)
// =========================================================
Route::get('/health', fn () => response()->json(['status' => 'ok', 'app' => 'Cyber Esport UKM API']));

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/programs', [ProgramController::class, 'index']);
Route::get('/programs/{id}', [ProgramController::class, 'show']);

Route::get('/schedules', [ScheduleController::class, 'index']);
Route::get('/schedules/{id}', [ScheduleController::class, 'show']);

// =========================================================
// AUTHENTICATED ROUTES (User & Admin - Wajib JWT Token)
// =========================================================
Route::middleware('auth:api')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/me', [AuthController::class, 'updateProfile']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::post('/refresh', [AuthController::class, 'refresh']);

    // Member actions (daftar scrim/event & kirim aspirasi tanpa isi ulang nama/email)
    Route::get('/member/registrations', [MemberController::class, 'myRegistrations']);
    Route::post('/schedules/{id}/register', [MemberController::class, 'registerSchedule']);
    Route::delete('/schedules/{id}/register', [MemberController::class, 'cancelSchedule']);

    Route::get('/member/aspirations', [MemberController::class, 'myAspirations']);
    Route::post('/aspirations', [MemberController::class, 'storeAspiration']);
});

// =========================================================
// ADMIN ONLY ROUTES (Role: admin - Wajib JWT + Admin Role)
// Semua operasi CRUD & Statistik Dashboard Admin
// =========================================================
Route::middleware(['auth:api', 'admin'])->group(function () {
    Route::get('/admin/stats', [AdminController::class, 'stats']);
    Route::get('/admin/users', [AdminController::class, 'users']);
    Route::get('/admin/aspirations', [AdminController::class, 'aspirations']);
    Route::put('/admin/aspirations/{id}', [AdminController::class, 'updateAspirationStatus']);

    // CRUD Program Kerja + Upload Gambar
    Route::post('/programs', [ProgramController::class, 'store']);
    Route::put('/programs/{id}', [ProgramController::class, 'update']);
    Route::post('/programs/{id}', [ProgramController::class, 'update']);
    Route::delete('/programs/{id}', [ProgramController::class, 'destroy']);

    // CRUD Jadwal Scrim & Turnamen
    Route::post('/schedules', [ScheduleController::class, 'store']);
    Route::put('/schedules/{id}', [ScheduleController::class, 'update']);
    Route::delete('/schedules/{id}', [ScheduleController::class, 'destroy']);
});
