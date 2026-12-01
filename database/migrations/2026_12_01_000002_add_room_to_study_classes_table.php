<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('study_classes', function (Blueprint $table) {
            $table->string('room', 60)->nullable()->after('end_time');
        });

        $classes = DB::table('study_classes')->select(['id', 'session_number'])->get();
        foreach ($classes as $index => $cls) {
            DB::table('study_classes')
                ->where('id', $cls->id)
                ->update(['room' => 'Ruang R-0'.(($index % 5) + 1)]);
        }
    }

    public function down(): void
    {
        Schema::table('study_classes', function (Blueprint $table) {
            $table->dropColumn('room');
        });
    }
};
