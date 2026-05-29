<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class WorkEntry extends Model
{
    use HasFactory;

    protected $fillable = [
        'date',
        'work_type_id',
        'volume',
        'unit',
        'worker_name'
    ];

    public function workType()
    {
        return $this->belongsTo(WorkType::class);
    }
}
