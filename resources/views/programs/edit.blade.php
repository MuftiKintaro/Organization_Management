<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Program Kerja - UKM Esports</title>
    <link rel="stylesheet" href="{{ asset('style.css') }}">
</head>
<body style="background-color: #0b0f19; color: #f8fafc; font-family: 'Segoe UI', sans-serif; padding: 40px 20px;">

    <div style="max-width: 560px; margin: 0 auto; background: #131b2e; border: 1px solid #1e293b; border-radius: 16px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.6);">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1e293b; padding-bottom: 14px; margin-bottom: 22px;">
            <h2 style="color: #06b6d4; margin: 0; font-size: 1.3rem;">✏️ Edit Program Kerja</h2>
            <a href="{{ route('dashboard') }}" style="color: #94a3b8; font-size: 0.85rem;">← Kembali</a>
        </div>

        <form action="{{ route('programs.update', $program->id) }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')

            <div class="form-group">
                <label for="judul">Judul Program Kerja</label>
                <input type="text" id="judul" name="judul" value="{{ old('judul', $program->judul) }}">
                @error('judul')
                    <span style="color: #f87171; font-size: 12px; display: block; margin-top: 5px;">⚠️ {{ $message }}</span>
                @enderror
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                <div class="form-group">
                    <label for="icon">Icon Emoji</label>
                    <select id="icon" name="icon" class="form-control-select" style="width: 100%;">
                        <option value="🏆" {{ old('icon', $program->icon) == '🏆' ? 'selected' : '' }}>🏆 Turnamen</option>
                        <option value="🎓" {{ old('icon', $program->icon) == '🎓' ? 'selected' : '' }}>🎓 Bootcamp / Pelatihan</option>
                        <option value="🎯" {{ old('icon', $program->icon) == '🎯' ? 'selected' : '' }}>🎯 Scrim / Seleksi</option>
                        <option value="⚙️" {{ old('icon', $program->icon) == '⚙️' ? 'selected' : '' }}>⚙️ Infrastruktur</option>
                        <option value="🎙️" {{ old('icon', $program->icon) == '🎙️' ? 'selected' : '' }}>🎙️ Caster / Media</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="status">Status Proker</label>
                    <select id="status" name="status" class="form-control-select" style="width: 100%;">
                        <option value="Perencanaan" {{ old('status', $program->status) == 'Perencanaan' ? 'selected' : '' }}>Perencanaan</option>
                        <option value="Sedang Berjalan" {{ old('status', $program->status) == 'Sedang Berjalan' ? 'selected' : '' }}>Sedang Berjalan</option>
                        <option value="Terlaksana" {{ old('status', $program->status) == 'Terlaksana' ? 'selected' : '' }}>Terlaksana</option>
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label for="tanggal">Target Tanggal Pelaksanaan</label>
                <input type="text" id="tanggal" name="tanggal" value="{{ old('tanggal', $program->tanggal) }}">
            </div>

            <div class="form-group">
                <label for="image">Ganti Poster / Banner (Opsional · Maks 2MB)</label>
                @if ($program->image)
                    <div style="margin-bottom: 10px;">
                        <img src="{{ asset('storage/' . $program->image) }}" alt="{{ $program->judul }}" style="width: 100%; max-height: 160px; object-fit: cover; border-radius: 8px; border: 1px solid #334155;">
                        <small style="color: #94a3b8; display: block; margin-top: 4px;">Path saat ini: {{ $program->image }}</small>
                    </div>
                @endif
                <input type="file" id="image" name="image" accept="image/*" style="width: 100%; padding: 10px; background-color: #0f172a; border: 1px solid #334155; border-radius: 8px; color: #f8fafc;">
                @error('image')
                    <span style="color: #f87171; font-size: 12px; display: block; margin-top: 5px;">⚠️ {{ $message }}</span>
                @enderror
            </div>

            <div class="form-group">
                <label for="deskripsi">Deskripsi Program Kerja</label>
                <textarea id="deskripsi" name="deskripsi" rows="4" style="width: 100%; padding: 12px 14px; background-color: #0f172a; border: 1px solid #334155; border-radius: 8px; color: #f8fafc; font-size: 14px; outline: none; resize: vertical;">{{ old('deskripsi', $program->deskripsi) }}</textarea>
                @error('deskripsi')
                    <span style="color: #f87171; font-size: 12px; display: block; margin-top: 5px;">⚠️ {{ $message }}</span>
                @enderror
            </div>

            <button type="submit" class="button button-full">Update Program Kerja</button>
        </form>
    </div>

</body>
</html>
