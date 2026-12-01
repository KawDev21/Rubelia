<?php

use App\Models\EducationLevel;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('profile page is displayed', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->get(route('profile.edit'));

    $response->assertOk();
});

test('profile information can be updated', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    $user->refresh();

    expect($user->name)->toBe('Test User');
    expect($user->email)->toBe('test@example.com');
    expect($user->email_verified_at)->toBeNull();
});

test('email is stored in lowercase so the user can still log in', function () {
    $user = User::factory()->create();

    $this
        ->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => 'Test@Example.com',
        ])
        ->assertSessionHasNoErrors();

    expect($user->refresh()->email)->toBe('test@example.com');

    $this->post(route('logout'));

    $this->post(route('login.store'), [
        'email' => 'Test@Example.com',
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($user);
});

test('email must be unique regardless of case', function () {
    User::factory()->create(['email' => 'taken@example.com']);

    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->from(route('profile.edit'))
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => 'Taken@Example.com',
        ]);

    $response
        ->assertSessionHasErrors('email')
        ->assertRedirect(route('profile.edit'));
});

test('email verification status is unchanged when the email address is unchanged', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->patch(route('profile.update'), [
            'name' => 'Test User',
            'email' => $user->email,
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    expect($user->refresh()->email_verified_at)->not->toBeNull();
});

test('user can delete their account', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->delete(route('profile.destroy'), [
            'password' => 'password',
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('home'));

    $this->assertGuest();
    expect($user->fresh())->toBeNull();
});

test('correct password must be provided to delete account', function () {
    $user = User::factory()->create();

    $response = $this
        ->actingAs($user)
        ->from(route('profile.edit'))
        ->delete(route('profile.destroy'), [
            'password' => 'wrong-password',
        ]);

    $response
        ->assertSessionHasErrors('password')
        ->assertRedirect(route('profile.edit'));

    expect($user->fresh())->not->toBeNull();
});

test('student can update full biodata, optional contacts, and upload profile photo', function () {
    Storage::fake('public');

    $level = EducationLevel::query()->create([
        'name' => 'SMP',
        'slug' => 'smp',
        'monthly_fee' => 325000,
        'sort_order' => 3,
    ]);

    $user = User::factory()->create([
        'name' => 'Alya Maharani',
        'email' => 'r26110001@rubelia.com',
        'role' => 'student',
    ]);

    $student = Student::query()->create([
        'user_id' => $user->id,
        'student_code' => 'R26110001',
        'education_level_id' => $level->id,
        'guardian_name' => 'Hendra Wijaya',
        'guardian_phone' => '081299001122',
        'enrolled_at' => '2026-11-01',
    ]);

    $photo = UploadedFile::fake()->image('avatar.jpg', 300, 300);

    $response = $this
        ->actingAs($user)
        ->post(route('profile.update.post'), [
            '_method' => 'patch',
            'name' => 'Alya Maharani Putri',
            'student_code' => 'R26110001',
            'education_level_id' => $level->id,
            'entry_period' => 'November 2026',
            'gender' => 'Perempuan',
            'religion' => 'Islam',
            'birth_place' => 'Bekasi',
            'birth_date' => '2012-03-18',
            'street_address' => 'Jl. Melati No. 12',
            'village' => 'Harapan Mulya',
            'district' => 'Medan Satria',
            'postal_code' => '17143',
            'student_phone' => '',
            'student_email' => '',
            'guardian_name' => 'Hendra Wijaya',
            'guardian_phone' => '081299001122',
            'avatar' => $photo,
        ]);

    $response
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('profile.edit'));

    $user->refresh();
    $student->refresh();

    expect($user->name)->toBe('Alya Maharani Putri');
    expect($user->email)->toBe('r26110001@rubelia.com');
    expect($user->avatar_path)->not->toBeNull();
    Storage::disk('public')->assertExists($user->avatar_path);

    expect($student->gender)->toBe('Perempuan');
    expect($student->religion)->toBe('Islam');
    expect($student->birth_place)->toBe('Bekasi');
    expect($student->street_address)->toBe('Jl. Melati No. 12');
    expect($student->village)->toBe('Harapan Mulya');
    expect($student->district)->toBe('Medan Satria');
    expect($student->postal_code)->toBe('17143');
    expect($student->student_phone)->toBeNull();
    expect($student->student_email)->toBeNull();
});
