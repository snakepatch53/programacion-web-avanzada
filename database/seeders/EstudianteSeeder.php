<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Estudiante;

class EstudianteSeeder extends Seeder
{
    public function run(): void
    {
         Estudiante::insert([
            [
                'nombres' => 'Juan Perez',
                'cedula' => '1234567890',
                'email' => 'juan.perez@example.com'
            ],
            [
                'nombres' => 'Maria Gomez',
                'cedula' => '0987654321',
                'email' => 'maria.gomez@example.com'
            ]
        ]);
    }
}
