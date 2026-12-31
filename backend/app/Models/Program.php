<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Program extends Model
{
    use HasFactory;

    protected $fillable = [
        'judul',
        'category',
        'icon',
        'deskripsi',
        'image',
        'status',
        'tanggal',
    ];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image) {
            return '/images/program-tournament.jpg';
        }

        if (str_starts_with($this->image, 'http://') || str_starts_with($this->image, 'https://')) {
            return $this->image;
        }

        if (str_starts_with($this->image, '/')) {
            return $this->image;
        }

        if (str_starts_with($this->image, 'images/')) {
            return '/' . $this->image;
        }

        return '/storage/' . ltrim($this->image, '/');
    }
}
