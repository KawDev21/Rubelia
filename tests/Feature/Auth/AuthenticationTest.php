<?php

use App\Models\User;
use App\Support\ProgressiveLoginRateLimiter;
use Laravel\Fortify\Features;

test('login screen can be rendered', function () {
    $response = $this->get(route('login'));

    $response->assertOk();
});

test('users can authenticate using the login screen', function () {
    $user = User::factory()->create();

    $response = $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('dashboard', absolute: false));
});

test('users with two factor enabled are redirected to two factor challenge', function () {
    $this->skipUnlessFortifyHas(Features::twoFactorAuthentication());

    Features::twoFactorAuthentication([
        'confirm' => true,
        'confirmPassword' => true,
    ]);

    $user = User::factory()->withTwoFactor()->create();

    $response = $this->post(route('login'), [
        'email' => $user->email,
        'password' => 'password',
    ]);

    $response->assertRedirect(route('two-factor.login'));
    $response->assertSessionHas('login.id', $user->id);
    $this->assertGuest();
});

test('users can not authenticate with invalid password', function () {
    $user = User::factory()->create();

    $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $this->assertGuest();
});

test('users can logout', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post(route('logout'));

    $response->assertRedirect(route('home'));

    $this->assertGuest();
});

test('login locks for 1 minute after 3 failed attempts and escalates duration on continuous failures', function () {
    $user = User::factory()->create();
    $limiter = app(ProgressiveLoginRateLimiter::class);

    // Gagal ke-1 dan ke-2 belum mengunci
    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'wrong-1'])
        ->assertUnprocessable();
    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'wrong-2'])
        ->assertUnprocessable();

    expect($limiter->availableIn(request()))->toBe(0);

    // Gagal ke-3 langsung mengunci selama 60 detik (1 menit)
    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'wrong-3'])
        ->assertTooManyRequests();

    expect($limiter->availableIn(request()))->toBeBetween(58, 60);

    // Selama masa kunci 1 menit, bahkan password benar pun tetap ditolak
    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'password'])
        ->assertTooManyRequests();
    $this->assertGuest();

    // Setelah 1 menit berlalu, gagal ke-4 beruntun menaikkan durasi kunci menjadi 2 menit (120 detik)
    $this->travel(61)->seconds();

    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'wrong-4'])
        ->assertTooManyRequests();

    expect($limiter->availableIn(request()))->toBeBetween(118, 120);

    // Setelah 2 menit berlalu, gagal ke-5 beruntun menaikkan durasi kunci menjadi 4 menit (240 detik)
    $this->travel(121)->seconds();

    $this->postJson(route('login.store'), ['email' => $user->email, 'password' => 'wrong-5'])
        ->assertTooManyRequests();

    expect($limiter->availableIn(request()))->toBeBetween(238, 240);

    // Setelah masa kunci selesai, login berhasil dan penghitung di-reset ke 0
    $this->travel(241)->seconds();

    $this->post(route('login.store'), ['email' => $user->email, 'password' => 'password'])
        ->assertRedirect(route('dashboard', absolute: false));

    $this->assertAuthenticatedAs($user);
    expect($limiter->attempts(request()))->toBe(0);
});

test('sql injection payloads on login are safely rejected and trigger IP lockout', function () {
    User::factory()->create(['email' => 'admin@owner.rubelia.com']);

    $payloads = [
        "' OR '1'='1' --",
        "admin@owner.rubelia.com' UNION SELECT 1,2,3 --",
        '" OR 1=1; DROP TABLE users; --',
    ];

    foreach ($payloads as $idx => $payload) {
        $res = $this->postJson(route('login.store'), [
            'email' => $payload,
            'password' => "' OR '1'='1",
        ]);

        if ($idx < 2) {
            $res->assertUnprocessable();
        } else {
            $res->assertTooManyRequests();
        }
    }

    $this->assertGuest();
    expect(User::query()->count())->toBe(1);
});
