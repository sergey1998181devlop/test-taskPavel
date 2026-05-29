<?php

namespace Database\Seeders;

use App\Models\WorkType;
use App\Models\WorkEntry;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $types = [
            'Кладка перегородок',
            'Монтаж опалубки',
            'Бетонирование',
            'Штукатурка стен',
            'Электромонтажные работы'
        ];

        foreach ($types as $type) {
            WorkType::create(['name' => $type]);
        }

        $workTypes = WorkType::all();

        WorkEntry::create([
            'date' => now()->subDays(2)->format('Y-m-d'),
            'work_type_id' => $workTypes[0]->id,
            'volume' => 15.5,
            'unit' => 'м²',
            'worker_name' => 'Иванов И.И.'
        ]);

        WorkEntry::create([
            'date' => now()->subDay()->format('Y-m-d'),
            'work_type_id' => $workTypes[1]->id,
            'volume' => 10.0,
            'unit' => 'м²',
            'worker_name' => 'Петров П.П.'
        ]);
    }
}
