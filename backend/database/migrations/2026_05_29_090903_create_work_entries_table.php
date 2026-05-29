<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('work_entries', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->foreignId('work_type_id')->nullable()->constrained()->onDelete('set null');
            $table->decimal('volume', 10, 2);
            $table->string('unit');
            $table->string('worker_name');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('work_entries');
    }
};
