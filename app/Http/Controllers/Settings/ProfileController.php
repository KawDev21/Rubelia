<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileDeleteRequest;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use App\Models\EducationLevel;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Show the user's profile settings page.
     */
    public function edit(Request $request): Response
    {
        $user = $request->user();
        $studentProfile = null;
        $mentorSpecialization = null;

        if ($user->isStudent()) {
            $student = $user->student()->with('educationLevel:id,name,slug')->first();
            if ($student) {
                $months = [
                    1 => 'Januari', 2 => 'Februari', 3 => 'Maret', 4 => 'April',
                    5 => 'Mei', 6 => 'Juni', 7 => 'Juli', 8 => 'Agustus',
                    9 => 'September', 10 => 'Oktober', 11 => 'November', 12 => 'Desember',
                ];
                $fallbackPeriod = $student->enrolled_at
                    ? ($months[(int) $student->enrolled_at->format('n')].' '.$student->enrolled_at->format('Y'))
                    : '';

                $studentProfile = [
                    'id' => $student->id,
                    'student_code' => $student->student_code,
                    'education_level_id' => $student->education_level_id,
                    'education_level_name' => $student->educationLevel?->name ?? '-',
                    'enrolled_at' => $student->enrolled_at?->format('Y-m-d'),
                    'entry_period' => $student->entry_period ?: $fallbackPeriod,
                    'gender' => $student->gender ?? '',
                    'religion' => $student->religion ?? '',
                    'birth_place' => $student->birth_place ?? '',
                    'birth_date' => $user->birth_date?->format('Y-m-d') ?? '',
                    'street_address' => $student->street_address ?? ($student->address ?? ''),
                    'village' => $student->village ?? '',
                    'district' => $student->district ?? '',
                    'postal_code' => $student->postal_code ?? '',
                    'student_phone' => $student->student_phone ?? '',
                    'student_email' => $student->student_email ?? '',
                    'guardian_name' => $student->guardian_name ?? '',
                    'guardian_phone' => $student->guardian_phone ?? '',
                ];
            }
        } elseif ($user->isMentor()) {
            $mentorSpecialization = $user->mentorProfile()->value('specialization');
        }

        return Inertia::render('settings/profile', [
            'mustVerifyEmail' => $user instanceof MustVerifyEmail,
            'status' => $request->session()->get('status'),
            'studentProfile' => $studentProfile,
            'educationLevels' => EducationLevel::query()
                ->orderBy('sort_order')
                ->get(['id', 'name', 'slug']),
            'mentorSpecialization' => $mentorSpecialization,
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();

        $user->name = $validated['name'];

        if (! empty($validated['email'])) {
            $user->email = $validated['email'];
        }

        if (array_key_exists('birth_date', $validated)) {
            $user->birth_date = $validated['birth_date'] ?: null;
        }

        if (array_key_exists('phone', $validated) && ! $user->isStudent()) {
            $user->phone = $validated['phone'] ?: null;
        }

        if ($request->boolean('remove_avatar') && $user->avatar_path) {
            Storage::disk('public')->delete($user->avatar_path);
            $user->avatar_path = null;
        }

        if ($request->hasFile('avatar')) {
            if ($user->avatar_path) {
                Storage::disk('public')->delete($user->avatar_path);
            }
            $user->avatar_path = $request->file('avatar')->store('avatars', 'public');
        }

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        if ($user->isStudent() && $user->student) {
            $student = $user->student;

            if (! empty($validated['student_code'])) {
                $student->student_code = $validated['student_code'];
            }
            if (! empty($validated['education_level_id'])) {
                $student->education_level_id = (int) $validated['education_level_id'];
            }
            if (array_key_exists('entry_period', $validated)) {
                $student->entry_period = $validated['entry_period'] ?: null;
            }
            if (array_key_exists('gender', $validated)) {
                $student->gender = $validated['gender'] ?: null;
            }
            if (array_key_exists('religion', $validated)) {
                $student->religion = $validated['religion'] ?: null;
            }
            if (array_key_exists('birth_place', $validated)) {
                $student->birth_place = $validated['birth_place'] ?: null;
            }
            if (array_key_exists('street_address', $validated)) {
                $student->street_address = $validated['street_address'] ?: null;
            }
            if (array_key_exists('village', $validated)) {
                $student->village = $validated['village'] ?: null;
            }
            if (array_key_exists('district', $validated)) {
                $student->district = $validated['district'] ?: null;
            }
            if (array_key_exists('postal_code', $validated)) {
                $student->postal_code = $validated['postal_code'] ?: null;
            }
            if (array_key_exists('student_phone', $validated)) {
                $student->student_phone = $validated['student_phone'] ?: null;
                $user->update(['phone' => $validated['student_phone'] ?: $student->guardian_phone]);
            }
            if (array_key_exists('student_email', $validated)) {
                $student->student_email = $validated['student_email'] ?: null;
            }
            if (! empty($validated['guardian_name'])) {
                $student->guardian_name = $validated['guardian_name'];
            }
            if (! empty($validated['guardian_phone'])) {
                $student->guardian_phone = $validated['guardian_phone'];
            }

            // Sinkronkan ringkasan alamat untuk tampilan tabel staf/admin
            $addressParts = array_values(array_filter([
                $student->street_address,
                $student->village ? 'Kel. '.$student->village : null,
                $student->district ? 'Kec. '.$student->district : null,
                $student->postal_code,
            ]));
            if ($addressParts !== []) {
                $student->address = implode(', ', $addressParts);
            }

            $student->save();
        } elseif ($user->isMentor() && array_key_exists('specialization', $validated)) {
            $user->mentorProfile()->updateOrCreate(
                ['user_id' => $user->id],
                ['specialization' => $validated['specialization'] ?: null]
            );
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Data profil dan biodata berhasil diperbarui.']);

        return to_route('profile.edit');
    }

    /**
     * Delete the user's profile.
     */
    public function destroy(ProfileDeleteRequest $request): RedirectResponse
    {
        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
