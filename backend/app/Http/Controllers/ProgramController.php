<?php

namespace App\Http\Controllers;

use App\Models\Program;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProgramController extends Controller
{
    public function index(Request $request)
    {
        $query = Program::query()->orderByDesc('created_at')->orderByDesc('id');

        if ($request->filled('status') && strtolower($request->query('status')) !== 'semua') {
            $query->where('status', $request->query('status'));
        }

        if ($request->filled('category') && strtolower($request->query('category')) !== 'semua') {
            $query->where('category', $request->query('category'));
        }

        if ($request->filled('search')) {
            $keyword = $request->query('search');
            $query->where(function ($q) use ($keyword) {
                $q->where('judul', 'like', "%{$keyword}%")
                  ->orWhere('deskripsi', 'like', "%{$keyword}%")
                  ->orWhere('category', 'like', "%{$keyword}%");
            });
        }

        $programs = $query->get();

        return response()->json([
            'data' => $programs,
        ], 200);
    }

    public function show($id)
    {
        $program = Program::find($id);

        if (! $program) {
            return response()->json([
                'message' => 'Program kerja tidak ditemukan.',
            ], 404);
        }

        return response()->json([
            'data' => $program,
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul'     => 'required|string|max:120',
            'category'  => 'nullable|string|max:50',
            'deskripsi' => 'required|string',
            'image'     => 'nullable|image|max:2048',
            'icon'      => 'nullable|string|max:20',
            'status'    => 'nullable|in:Perencanaan,Sedang Berjalan,Terlaksana',
            'tanggal'   => 'nullable|string|max:100',
        ], [
            'judul.required'     => 'Judul program kerja wajib diisi.',
            'judul.max'          => 'Judul maksimal 120 karakter.',
            'deskripsi.required' => 'Deskripsi program kerja wajib diisi.',
            'image.image'        => 'File yang diunggah harus berupa gambar (JPG, PNG, WEBP).',
            'image.max'          => 'Ukuran gambar maksimal adalah 2 MB.',
            'status.in'          => 'Status harus Perencanaan, Sedang Berjalan, atau Terlaksana.',
        ]);

        $imagePath = 'images/program-tournament.jpg';
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('programs', 'public');
        }

        $program = Program::create([
            'judul'     => $validated['judul'],
            'category'  => $validated['category'] ?? 'Umum',
            'icon'      => $validated['icon'] ?? 'trophy',
            'deskripsi' => $validated['deskripsi'],
            'image'     => $imagePath,
            'status'    => $validated['status'] ?? 'Perencanaan',
            'tanggal'   => $validated['tanggal'] ?? null,
        ]);

        return response()->json([
            'message' => 'Program kerja berhasil ditambahkan.',
            'data'    => $program,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $program = Program::find($id);

        if (! $program) {
            return response()->json([
                'message' => 'Program kerja tidak ditemukan.',
            ], 404);
        }

        $validated = $request->validate([
            'judul'     => 'required|string|max:120',
            'category'  => 'nullable|string|max:50',
            'deskripsi' => 'required|string',
            'image'     => 'nullable|image|max:2048',
            'icon'      => 'nullable|string|max:20',
            'status'    => 'nullable|in:Perencanaan,Sedang Berjalan,Terlaksana',
            'tanggal'   => 'nullable|string|max:100',
        ], [
            'judul.required'     => 'Judul program kerja wajib diisi.',
            'judul.max'          => 'Judul maksimal 120 karakter.',
            'deskripsi.required' => 'Deskripsi program kerja wajib diisi.',
            'image.image'        => 'File yang diunggah harus berupa gambar (JPG, PNG, WEBP).',
            'image.max'          => 'Ukuran gambar maksimal adalah 2 MB.',
            'status.in'          => 'Status harus Perencanaan, Sedang Berjalan, atau Terlaksana.',
        ]);

        $imagePath = $program->image;

        if ($request->hasFile('image')) {
            if ($this->isUploadedStorageFile($program->image) && Storage::disk('public')->exists($program->image)) {
                Storage::disk('public')->delete($program->image);
            }
            $imagePath = $request->file('image')->store('programs', 'public');
        }

        $program->update([
            'judul'     => $validated['judul'],
            'category'  => $validated['category'] ?? $program->category ?? 'Umum',
            'icon'      => $validated['icon'] ?? $program->icon ?? 'trophy',
            'deskripsi' => $validated['deskripsi'],
            'image'     => $imagePath,
            'status'    => $validated['status'] ?? $program->status ?? 'Perencanaan',
            'tanggal'   => $validated['tanggal'] ?? $program->tanggal,
        ]);

        return response()->json([
            'message' => 'Program kerja berhasil diperbarui.',
            'data'    => $program,
        ], 200);
    }

    public function destroy($id)
    {
        $program = Program::find($id);

        if (! $program) {
            return response()->json([
                'message' => 'Program kerja tidak ditemukan.',
            ], 404);
        }

        if ($this->isUploadedStorageFile($program->image) && Storage::disk('public')->exists($program->image)) {
            Storage::disk('public')->delete($program->image);
        }

        $program->delete();

        return response()->json([
            'message' => 'Program kerja berhasil dihapus.',
        ], 200);
    }

    private function isUploadedStorageFile(?string $path): bool
    {
        if (! $path) {
            return false;
        }

        return ! str_starts_with($path, 'images/')
            && ! str_starts_with($path, '/images/')
            && ! str_starts_with($path, 'http');
    }
}
