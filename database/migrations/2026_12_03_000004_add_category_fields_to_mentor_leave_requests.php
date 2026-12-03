<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('mentor_leave_requests', function (Blueprint $table) {
            if (! Schema::hasColumn('mentor_leave_requests', 'category')) {
                $table->string('category', 25)->default('izin')->after('study_class_id');
            }
            if (! Schema::hasColumn('mentor_leave_requests', 'end_date')) {
                $table->date('end_date')->nullable()->after('session_date');
            }
            if (! Schema::hasColumn('mentor_leave_requests', 'reschedule_date')) {
                $table->date('reschedule_date')->nullable()->after('end_date');
            }
            if (! Schema::hasColumn('mentor_leave_requests', 'reschedule_start_time')) {
                $table->string('reschedule_start_time', 5)->nullable()->after('reschedule_date');
            }
            if (! Schema::hasColumn('mentor_leave_requests', 'reschedule_end_time')) {
                $table->string('reschedule_end_time', 5)->nullable()->after('reschedule_start_time');
            }

            $table->index(['category', 'status']);
        });
    }

    public function down(): void
    {
        Schema::table('mentor_leave_requests', function (Blueprint $table) {
            $table->dropIndex(['category', 'status']);
            $table->dropColumn([
                'category',
                'end_date',
                'reschedule_date',
                'reschedule_start_time',
                'reschedule_end_time',
            ]);
        });
    }
};
