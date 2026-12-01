<?php

namespace App\Http\Requests\Settings;

use App\Models\Student;
use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        if (config('fortify.lowercase_usernames') && is_string($this->input('email')) && $this->input('email') !== '') {
            $this->merge(['email' => Str::lower(trim($this->input('email')))]);
        }

        if (is_string($this->input('student_email'))) {
            $trimmed = trim($this->input('student_email'));
            $this->merge(['student_email' => $trimmed === '' ? null : Str::lower($trimmed)]);
        }

        if (is_string($this->input('student_code')) && $this->input('student_code') !== '') {
            $this->merge(['student_code' => strtoupper(trim($this->input('student_code')))]);
        }
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $user = $this->user();
        $studentId = $user?->student?->id;

        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'nullable',
                'string',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($user?->id),
            ],
            'phone' => ['nullable', 'string', 'max:30'],
            'birth_date' => ['nullable', 'date'],
            'avatar' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'remove_avatar' => ['nullable', 'boolean'],

            // Detail Murid & Biodata Lengkap Murid
            'student_code' => [
                'nullable',
                'string',
                'max:30',
                Rule::unique(Student::class, 'student_code')->ignore($studentId),
            ],
            'education_level_id' => ['nullable', 'integer', 'exists:education_levels,id'],
            'entry_period' => ['nullable', 'string', 'max:100'],
            'gender' => ['nullable', 'string', Rule::in(['Laki-laki', 'Perempuan'])],
            'religion' => [
                'nullable',
                'string',
                Rule::in(['Islam', 'Kristen Protestan', 'Katolik', 'Hindu', 'Buddha', 'Konghucu']),
            ],
            'birth_place' => ['nullable', 'string', 'max:100'],
            'street_address' => ['nullable', 'string', 'max:255'],
            'village' => ['nullable', 'string', 'max:100'],
            'district' => ['nullable', 'string', 'max:100'],
            'postal_code' => ['nullable', 'string', 'max:15'],
            'student_phone' => ['nullable', 'string', 'max:30'],
            'student_email' => ['nullable', 'string', 'email', 'max:255'],

            // Biodata Singkat Orang Tua / Wali
            'guardian_name' => ['nullable', 'string', 'max:255'],
            'guardian_phone' => ['nullable', 'string', 'max:30'],

            // Mentor opsional
            'specialization' => ['nullable', 'string', 'max:255'],
        ];
    }
}
