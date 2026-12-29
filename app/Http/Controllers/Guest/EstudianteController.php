<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Estudiante;
use Illuminate\Http\Request;

class EstudianteController extends Controller
{
    public function index()
    {
        $estudiantes = Estudiante::all();
        return inertia('guest/estudiantes/index', compact('estudiantes'));
    }

    public function create()
    {
         return inertia('guest/estudiantes/create');
    }

    public function store(Request $request)
    {
        //
    }

    public function edit(Estudiante $estudiante)
    {
        //
    }

    public function update(Request $request, Estudiante $estudiante)
    {
        //
    }

    public function destroy(Estudiante $estudiante)
    {
        //
    }
}
