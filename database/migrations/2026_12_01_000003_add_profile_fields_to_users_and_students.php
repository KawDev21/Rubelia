<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'avatar_path')) {
                $table->string('avatar_path')->nullable()->after('phone');
            }
        });

        Schema::table('students', function (Blueprint $table) {
            if (! Schema::hasColumn('students', 'entry_period')) {
                $table->string('entry_period', 100)->nullable()->after('enrolled_at');
            }
            if (! Schema::hasColumn('students', 'gender')) {
                $table->string('gender', 20)->nullable()->after('entry_period');
            }
            if (! Schema::hasColumn('students', 'religion')) {
                $table->string('religion', 40)->nullable()->after('gender');
            }
            if (! Schema::hasColumn('students', 'birth_place')) {
                $table->string('birth_place', 100)->nullable()->after('religion');
            }
            if (! Schema::hasColumn('students', 'street_address')) {
                $table->string('street_address')->nullable()->after('address');
            }
            if (! Schema::hasColumn('students', 'village')) {
                $table->string('village', 100)->nullable()->after('street_address');
            }
            if (! Schema::hasColumn('students', 'district')) {
                $table->string('district', 100)->nullable()->after('village');
            }
            if (! Schema::hasColumn('students', 'postal_code')) {
                $table->string('postal_code', 15)->nullable()->after('district');
            }
            if (! Schema::hasColumn('students', 'student_phone')) {
                $table->string('student_phone', 30)->nullable()->after('postal_code');
            }
            if (! Schema::hasColumn('students', 'student_email')) {
                $table->string('student_email')->nullable()->after('student_phone');
            }
        });

        // Isi nilai awal yang rapi untuk data murid yang sudah ada agar siap tampil
        $months = [
            1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April',
            5 => 'Mei', 6 => 'Juni', 7 => 'Juli', 8 => 'Agustus',
            9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember',
        ];

        $existingStudents = DB::table('students')->get();
        foreach ($existingStudents as $row) {
            $enrolledTimestamp = $row->enrolled_at ? strtotime((string) $row->enrolled_at) : false;
            $period = $enrolledTimestamp
                ? ($months[(int) date('n', $enrolledTimestamp)].' '.date('Y', $enrolledTimestamp))
                : 'November 2026';

            DB::table('students')
                ->where('id', $row->id)
                ->update([
                    'entry_period' => $row->entry_period ?: $period,
                    'street_address' => $row->street_address ?: $row->address,
                ]);
        }
    }

    public function down(): void
    {
        Schema::table('students', function (Blueprint $table) {
            $columns = array_filter([
                'entry_period',
                'gender',
                'religion',
                'birth_place',
                'street_address',
                'village',
                'district',
                'postal_code',
                'student_phone',
                'student_email',
            ], fn (string $col) => Schema::hasColumn('students', $col));

            if ($columns !== []) {
                $table->dropColumn($columns);
            }
        });

        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'avatar_path')) {
                $table->dropColumn('avatar_path');
            }
        });
    }
};
