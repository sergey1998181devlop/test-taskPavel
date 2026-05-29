<?php

namespace App\Http\Controllers;

use App\Models\WorkEntry;
use Illuminate\Http\Request;

class WorkEntryController extends Controller
{
    public function index(Request $request)
    {
        $query = WorkEntry::with('workType');

        if ($request->has('sort_by')) {
            $sortOrder = $request->get('sort_order', 'asc');
            $query->orderBy($request->get('sort_by'), $sortOrder);
        } else {
            $query->orderBy('date', 'desc');
        }

        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date',
            'work_type_id' => 'required|exists:work_types,id',
            'volume' => 'required|numeric',
            'unit' => 'required|string',
            'worker_name' => 'required|string',
        ]);

        $workEntry = WorkEntry::create($validated);
        return response()->json($workEntry->load('workType'), 201);
    }

    public function show(WorkEntry $workEntry)
    {
        return response()->json($workEntry->load('workType'));
    }

    public function update(Request $request, WorkEntry $workEntry)
    {
        $validated = $request->validate([
            'date' => 'date',
            'work_type_id' => 'exists:work_types,id',
            'volume' => 'numeric',
            'unit' => 'string',
            'worker_name' => 'string',
        ]);

        $workEntry->update($validated);
        return response()->json($workEntry->load('workType'));
    }

    public function destroy(WorkEntry $workEntry)
    {
        $workEntry->delete();
        return response()->json(null, 204);
    }
}
