<?php

namespace App\Http\Controllers;

use App\Models\WorkType;
use Illuminate\Http\Request;

class WorkTypeController extends Controller
{
    public function index()
    {
        return response()->json(WorkType::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|unique:work_types',
        ]);

        $workType = WorkType::create($validated);
        return response()->json($workType, 201);
    }
}
