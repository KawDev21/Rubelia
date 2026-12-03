<?php

namespace App\Http\Controllers\Rubelia;

use App\Http\Controllers\Controller;
use App\Models\ClassSession;
use App\Models\MentorLeaveRequest;
use App\Models\Setting;
use App\Models\StudyClass;
use App\Models\User;
use App\Services\GeoService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class MentorAttendanceController extends Controller
{
    private const DAY_MAP = [
        0 => 'Minggu',
        1 => 'Senin',
        2 => 'Selasa',
        3 => 'Rabu',
        4 => 'Kamis',
        5 => 'Jumat',
        6 => 'Sabtu',
    ];

    public function index(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        abort_unless($user->isMentor() || $user->isStaff(), 403);

        $targetDate = $user->isMentor()
            ? now()->toDateString()
            : (string) $request->query('date', now()->toDateString());

        $carbonDate = Carbon::parse($targetDate);
        $dayName = self::DAY_MAP[$carbonDate->dayOfWeek];

        $geoConfig = [
            'officeName' => Setting::getValue('office_name', 'Bimbingan Belajar Rubelia'),
            'officeLat' => (float) Setting::getValue('office_lat', '-6.2000000'),
            'officeLng' => (float) Setting::getValue('office_lng', '106.8166660'),
            'maxRadiusMeters' => (int) Setting::getValue('office_radius_meters', '75'),
            'lateToleranceMinutes' => (int) Setting::getValue('late_tolerance_minutes', '5'),
        ];

        if ($user->isMentor()) {
            $substituteClassIds = MentorLeaveRequest::query()
                ->activeAbsenceOn($targetDate)
                ->where('substitute_user_id', $user->id)
                ->pluck('study_class_id')
                ->all();

            $onLeaveClassIds = MentorLeaveRequest::query()
                ->activeAbsenceOn($targetDate)
                ->where('mentor_id', $user->id)
                ->pluck('study_class_id')
                ->all();

            $rescheduledTodayIds = MentorLeaveRequest::query()
                ->where('status', 'approved')
                ->where('category', 'ganti_jadwal')
                ->whereNull('substitute_user_id')
                ->where('mentor_id', $user->id)
                ->whereDate('reschedule_date', $targetDate)
                ->pluck('study_class_id')
                ->all();

            $scheduledClasses = StudyClass::query()
                ->with('educationLevel:id,name,slug')
                ->withCount('activeEnrollments')
                ->where('is_active', true)
                ->where(function ($q) use ($user, $substituteClassIds) {
                    $q->where('mentor_id', $user->id);
                    if ($substituteClassIds !== []) {
                        $q->orWhereIn('id', $substituteClassIds);
                    }
                })
                ->get()
                ->filter(fn (StudyClass $cls) => (
                    in_array($dayName, $cls->days ?? [], true)
                    || in_array($cls->id, $substituteClassIds, true)
                    || in_array($cls->id, $rescheduledTodayIds, true)
                ) && ! in_array($cls->id, $onLeaveClassIds, true))
                ->sortBy('session_number')
                ->values();

            $sessionsTodayMap = ClassSession::query()
                ->whereDate('session_date', $targetDate)
                ->whereIn('study_class_id', $scheduledClasses->pluck('id')->all())
                ->get()
                ->keyBy('study_class_id');

            $todaySessionCards = $scheduledClasses->map(function (StudyClass $cls) use ($sessionsTodayMap, $user) {
                /** @var ClassSession|null $sess */
                $sess = $sessionsTodayMap->get($cls->id);
                $isCheckedIn = $sess !== null && $sess->mentor_checked_in_at !== null && $sess->is_location_valid;

                return [
                    'study_class_id' => $cls->id,
                    'class_name' => $cls->name,
                    'level_name' => $cls->educationLevel?->name ?? '-',
                    'room' => $cls->room ?? 'Ruang R-01',
                    'session_number' => $cls->session_number,
                    'start_time' => $cls->start_time,
                    'end_time' => $cls->end_time,
                    'students_count' => $cls->active_enrollments_count,
                    'is_substitute' => $cls->mentor_id !== $user->id,
                    'checked_in' => $isCheckedIn,
                    'checked_in_at' => $isCheckedIn ? $sess->mentor_checked_in_at?->format('H:i:s') : null,
                    'distance_meters' => $isCheckedIn ? $sess->distance_meters : null,
                    'late_minutes' => $isCheckedIn ? $sess->late_minutes : 0,
                    'fee_amount' => $isCheckedIn ? $sess->mentor_fee_amount : 0,
                ];
            })->values();
        } else {
            // Tampilan Pantauan Staff / Admin / Owner pada tanggal terpilih
            $activeSubstitutions = MentorLeaveRequest::query()
                ->with('substitute:id,name,role')
                ->activeAbsenceOn($targetDate)
                ->get()
                ->keyBy('study_class_id');

            $scheduledClasses = StudyClass::query()
                ->with(['educationLevel:id,name,slug', 'mentor:id,name'])
                ->withCount('activeEnrollments')
                ->where('is_active', true)
                ->get()
                ->filter(fn (StudyClass $cls) => in_array($dayName, $cls->days ?? [], true) || $activeSubstitutions->has($cls->id))
                ->sortBy('session_number')
                ->values();

            $sessionsMap = ClassSession::query()
                ->with('teacher:id,name')
                ->whereDate('session_date', $targetDate)
                ->whereIn('study_class_id', $scheduledClasses->pluck('id')->all())
                ->get()
                ->keyBy('study_class_id');

            $todaySessionCards = $scheduledClasses->map(function (StudyClass $cls) use ($sessionsMap, $activeSubstitutions) {
                /** @var ClassSession|null $sess */
                $sess = $sessionsMap->get($cls->id);
                $subReq = $activeSubstitutions->get($cls->id);
                $isCheckedIn = $sess !== null && $sess->mentor_checked_in_at !== null && $sess->is_location_valid;

                return [
                    'study_class_id' => $cls->id,
                    'class_name' => $cls->name,
                    'level_name' => $cls->educationLevel?->name ?? '-',
                    'room' => $cls->room ?? 'Ruang R-01',
                    'session_number' => $cls->session_number,
                    'start_time' => $cls->start_time,
                    'end_time' => $cls->end_time,
                    'students_count' => $cls->active_enrollments_count,
                    'mentor_name' => $sess?->teacher?->name
                        ?? $subReq?->substitute?->name
                        ?? $cls->mentor?->name
                        ?? '-',
                    'is_substitute' => $subReq !== null,
                    'checked_in' => $isCheckedIn,
                    'checked_in_at' => $isCheckedIn ? $sess->mentor_checked_in_at?->format('H:i:s') : null,
                    'distance_meters' => $isCheckedIn ? $sess->distance_meters : null,
                    'late_minutes' => $isCheckedIn ? $sess->late_minutes : 0,
                    'fee_amount' => $isCheckedIn ? $sess->mentor_fee_amount : 0,
                ];
            })->values();
        }

        $history = ClassSession::query()
            ->with(['studyClass:id,name,session_number,room', 'teacher:id,name,role'])
            ->whereNotNull('mentor_checked_in_at')
            ->where('is_location_valid', true)
            ->when($user->isMentor(), fn ($q) => $q->where('taught_by_user_id', $user->id))
            ->latest('session_date')
            ->latest('mentor_checked_in_at')
            ->limit(40)
            ->get()
            ->map(fn (ClassSession $s) => [
                'id' => $s->id,
                'session_date' => $s->session_date->format('Y-m-d'),
                'session_number' => $s->session_number,
                'scheduled_start_time' => $s->scheduled_start_time,
                'checked_in_at' => ($s->mentor_checked_in_at ?? $s->checked_in_at)->format('H:i:s'),
                'latitude' => $s->latitude,
                'longitude' => $s->longitude,
                'distance_meters' => $s->distance_meters,
                'late_minutes' => $s->late_minutes,
                'fee_amount' => $s->mentor_fee_amount,
                'class_name' => $s->studyClass?->name ?? '-',
                'room' => $s->studyClass?->room ?? '-',
                'teacher_name' => $s->teacher?->name ?? '-',
                'is_substitute' => $s->is_substitute,
            ]);

        return Inertia::render('rubelia/mentor-attendance/index', [
            'roleView' => $user->role,
            'date' => $targetDate,
            'dayLabel' => $dayName.', '.$carbonDate->format('d M Y'),
            'geoConfig' => $geoConfig,
            'sessionCards' => $todaySessionCards,
            'history' => $history,
        ]);
    }

    public function store(Request $request, GeoService $geo): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        abort_unless($user->isMentor(), 403, 'Fitur absensi sesi ini khusus untuk akun Mentor.');

        $validated = $request->validate([
            'study_class_id' => ['required', 'integer', 'exists:study_classes,id'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
        ]);

        $today = now()->toDateString();

        /** @var StudyClass $studyClass */
        $studyClass = StudyClass::query()->with('educationLevel')->findOrFail((int) $validated['study_class_id']);

        $isSubstituteToday = MentorLeaveRequest::query()
            ->activeAbsenceOn($today)
            ->where('study_class_id', $studyClass->id)
            ->where('substitute_user_id', $user->id)
            ->exists();

        $isOnLeaveToday = MentorLeaveRequest::query()
            ->activeAbsenceOn($today)
            ->where('study_class_id', $studyClass->id)
            ->where('mentor_id', $user->id)
            ->exists();

        $isAssigned = ($studyClass->mentor_id === $user->id && ! $isOnLeaveToday) || $isSubstituteToday;
        abort_unless($isAssigned, 403, 'Anda tidak terdaftar sebagai pengajar aktif pada sesi kelas ini hari ini.');

        $existingSession = ClassSession::query()
            ->where('study_class_id', $studyClass->id)
            ->whereDate('session_date', $today)
            ->first();

        if ($existingSession && $existingSession->mentor_checked_in_at !== null && $existingSession->is_location_valid) {
            throw ValidationException::withMessages([
                'study_class_id' => "Anda sudah melakukan absensi kehadiran untuk Sesi {$studyClass->session_number} ({$studyClass->name}) hari ini.",
            ]);
        }

        $officeLat = (float) Setting::getValue('office_lat', '-6.2000000');
        $officeLng = (float) Setting::getValue('office_lng', '106.8166660');
        $maxRadius = (int) Setting::getValue('office_radius_meters', '75');
        $tolerance = (int) Setting::getValue('late_tolerance_minutes', '5');

        $distance = $geo->distanceMeters(
            $officeLat,
            $officeLng,
            (float) $validated['latitude'],
            (float) $validated['longitude']
        );

        if ($distance > $maxRadius) {
            throw ValidationException::withMessages([
                'latitude' => "Absensi gagal: titik koordinat Anda berjarak {$distance} meter dari koordinat Rubelia (maksimal {$maxRadius} meter). Pastikan Anda berada di lokasi Rubelia untuk absen sesi ini.",
            ]);
        }

        $now = now();
        $lateMinutes = $geo->calculateLateMinutes($studyClass->start_time, $now, $tolerance);
        $fee = $user->mentorProfile?->fee_per_session
            ?: ($studyClass->educationLevel->default_mentor_fee ?? 0);

        if ($existingSession) {
            $existingSession->update([
                'taught_by_user_id' => $user->id,
                'is_substitute' => $studyClass->mentor_id !== $user->id,
                'checked_in_at' => $now,
                'mentor_checked_in_at' => $now,
                'latitude' => (float) $validated['latitude'],
                'longitude' => (float) $validated['longitude'],
                'distance_meters' => $distance,
                'is_location_valid' => true,
                'late_minutes' => $lateMinutes,
                'mentor_fee_amount' => $fee,
            ]);
        } else {
            ClassSession::query()->create([
                'study_class_id' => $studyClass->id,
                'session_date' => $today,
                'session_number' => $studyClass->session_number,
                'scheduled_start_time' => $studyClass->start_time,
                'taught_by_user_id' => $user->id,
                'is_substitute' => $studyClass->mentor_id !== $user->id,
                'checked_in_at' => $now,
                'mentor_checked_in_at' => $now,
                'latitude' => (float) $validated['latitude'],
                'longitude' => (float) $validated['longitude'],
                'distance_meters' => $distance,
                'is_location_valid' => true,
                'late_minutes' => $lateMinutes,
                'mentor_fee_amount' => $fee,
            ]);
        }

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Absensi Sesi {$studyClass->session_number} ({$studyClass->name}) berhasil tercatat ({$distance}m dari titik koordinat Rubelia).",
        ]);

        return back();
    }
}
