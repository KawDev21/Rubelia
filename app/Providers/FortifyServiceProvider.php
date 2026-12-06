<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use App\Models\User;
use App\Support\ProgressiveLoginRateLimiter;
use Illuminate\Auth\Events\Failed;
use Illuminate\Auth\Events\Lockout;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Laravel\Fortify\Contracts\LockoutResponse as LockoutResponseContract;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;
use Laravel\Fortify\LoginRateLimiter;

class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(ProgressiveLoginRateLimiter::class);
        $this->app->alias(ProgressiveLoginRateLimiter::class, LoginRateLimiter::class);

        $this->app->singleton(LockoutResponseContract::class, function ($app) {
            return new class($app->make(ProgressiveLoginRateLimiter::class)) implements LockoutResponseContract
            {
                public function __construct(private readonly ProgressiveLoginRateLimiter $limiter) {}

                public function toResponse($request)
                {
                    $seconds = max(1, $this->limiter->availableIn($request));
                    $duration = ProgressiveLoginRateLimiter::formatDuration($seconds);

                    throw ValidationException::withMessages([
                        Fortify::username() => [
                            "Akses login dikunci sementara demi keamanan. Silakan tunggu {$duration} sebelum mencoba lagi.",
                        ],
                    ])->status(429);
                }
            };
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureActions();
        $this->configureViews();
        $this->configureRateLimiting();
    }

    /**
     * Configure Fortify actions.
     */
    private function configureActions(): void
    {
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);
        Fortify::createUsersUsing(CreateNewUser::class);

        Fortify::authenticateUsing(function (Request $request) {
            $rawEmail = trim((string) $request->input(Fortify::username()));
            $password = (string) $request->input('password');
            $email = Str::lower($rawEmail);

            // Tolak lebih awal bila format bukan email valid atau melebihi batas wajar (cegah fuzzing/payload injeksi)
            $isMalformed = $email === ''
                || strlen($email) > 120
                || strlen($password) > 128
                || filter_var($email, FILTER_VALIDATE_EMAIL) === false;

            $user = $isMalformed
                ? null
                : User::query()->where('email', $email)->first();

            if (! $user || ! Hash::check($password, $user->password)) {
                event(new Failed(config('fortify.guard'), $user, [
                    Fortify::username() => $rawEmail,
                ]));

                /** @var ProgressiveLoginRateLimiter $limiter */
                $limiter = app(ProgressiveLoginRateLimiter::class);
                $failures = $limiter->recordFailure($request);

                if ($failures >= ProgressiveLoginRateLimiter::MAX_FREE_ATTEMPTS) {
                    event(new Lockout($request));
                    $seconds = max(1, $limiter->availableIn($request));
                    $duration = ProgressiveLoginRateLimiter::formatDuration($seconds);

                    throw ValidationException::withMessages([
                        Fortify::username() => [
                            "Percobaan login gagal {$failures} kali. Demi keamanan, akses dikunci selama {$duration}.",
                        ],
                    ])->status(429);
                }

                $remaining = ProgressiveLoginRateLimiter::MAX_FREE_ATTEMPTS - $failures;

                throw ValidationException::withMessages([
                    Fortify::username() => [
                        "Email atau kata sandi tidak sesuai. Sisa percobaan: {$remaining} kali sebelum dikunci 1 menit.",
                    ],
                ]);
            }

            if (! $user->is_active) {
                throw ValidationException::withMessages([
                    Fortify::username() => 'Akun Anda sedang dinonaktifkan. Silakan hubungi Admin Rubelia.',
                ]);
            }

            return $user;
        });
    }

    /**
     * Configure Fortify views.
     */
    private function configureViews(): void
    {
        Fortify::loginView(fn (Request $request) => Inertia::render('auth/login', [
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'status' => $request->session()->get('status'),
            'lockoutSeconds' => app(ProgressiveLoginRateLimiter::class)->availableIn($request),
        ]));

        Fortify::resetPasswordView(fn (Request $request) => Inertia::render('auth/reset-password', [
            'email' => $request->email,
            'token' => $request->route('token'),
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::requestPasswordResetLinkView(fn (Request $request) => Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::verifyEmailView(fn (Request $request) => Inertia::render('auth/verify-email', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::registerView(fn () => Inertia::render('auth/register', [
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::twoFactorChallengeView(fn () => Inertia::render('auth/two-factor-challenge'));

        Fortify::confirmPasswordView(fn () => Inertia::render('auth/confirm-password'));
    }

    /**
     * Configure rate limiting.
     */
    private function configureRateLimiting(): void
    {
        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        RateLimiter::for('passkeys', function (Request $request) {
            return Limit::perMinute(10)->by(
                ($request->input('credential.id') ?: $request->session()->getId()).'|'.$request->ip(),
            );
        });
    }
}
