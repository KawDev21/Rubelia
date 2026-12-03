<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('class_sessions', function (Blueprint $table) {
            if (! Schema::hasColumn('class_sessions', 'mentor_checked_in_at')) {
                $table->timestamp('mentor_checked_in_at')->nullable()->after('checked_in_at');
            }
        });

        DB::table('class_sessions')
            ->where('is_location_valid', true)
            ->whereNull('mentor_checked_in_at')
            ->update([
                'mentor_checked_in_at' => DB::raw('checked_in_at'),
            ]);
    }

    public function down(): void
    {
        Schema::table('class_sessions', function (Blueprint $table) {
            if (Schema::hasColumn('class_sessions', 'mentor_checked_in_at')) {
                $table->dropColumn('mentor_checked_in_at');
            }
        });
    }
};
