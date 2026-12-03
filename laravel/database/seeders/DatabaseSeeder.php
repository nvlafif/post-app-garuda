<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $alice = User::firstOrCreate(
            ['email' => 'alice@example.com'],
            [
                'name' => 'Alice Pratama',
                'password' => Hash::make('password123'),
            ]
        );

        $budi = User::firstOrCreate(
            ['email' => 'budi@example.com'],
            [
                'name' => 'Budi Santoso',
                'password' => Hash::make('password123'),
            ]
        );

        if (Post::count() === 0) {
            for ($i = 1; $i <= 12; $i++) {
                $owner = $i % 2 === 1 ? $alice : $budi;

                Post::create([
                    'user_id' => $owner->id,
                    'title' => "Artikel Contoh #{$i}: Implementasi Arsitektur Modern",
                    'content' => "Ini adalah konten lengkap untuk artikel nomor {$i} yang dibuat oleh {$owner->name}. Digunakan untuk menguji fitur server-side pagination (5 atau 10 data per halaman), otorisasi kepemilikan post (403 Forbidden jika bukan pemilik), serta tampilan komponen DaisyUI pada Next.js App Router.",
                ]);
            }
        }
    }
}