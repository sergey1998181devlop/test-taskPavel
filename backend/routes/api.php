<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\WorkEntryController;
use App\Http\Controllers\WorkTypeController;

Route::apiResource('work-entries', WorkEntryController::class);
Route::get('work-types', [WorkTypeController::class, 'index']);
Route::post('work-types', [WorkTypeController::class, 'store']);
