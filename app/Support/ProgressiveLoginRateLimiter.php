<?php

namespace App\Support;

use Illuminate\Cache\RateLimiter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Laravel\Fortify\LoginRateLimiter;

class ProgressiveLoginRateLimiter extends LoginRateLimiter
{
    public const MAX_FREE_ATTEMPTS = 3;

    private const STATE_TTL_SECONDS = 86400;

    private const MAX_LOCKOUT_SECONDS = 3600;

    public function __construct(RateLimiter $limiter)
    {
        parent::__construct($limiter);
    }

    /**
     * @return array{failures: int, locked_until: int}
     */
    private function getState(Request $request): array
    {
        /** @var array{failures?: int, locked_until?: int}|null $raw */
        $raw = Cache::get($this->throttleKey($request));

        return [
            'failures' => (int) ($raw['failures'] ?? 0),
            'locked_until' => (int) ($raw['locked_until'] ?? 0),
        ];
    }

    public function attempts(Request $request): int
    {
        return $this->getState($request)['failures'];
    }

    public function tooManyAttempts(Request $request): bool
    {
        return $this->availableIn($request) > 0;
    }

    public function availableIn(Request $request): int
    {
        $lockedUntil = $this->getState($request)['locked_until'];

        return max(0, $lockedUntil - now()->timestamp);
    }

    /**
     * Catat kegagalan login: gagal ke-3 dikunci 60 detik (1 menit),
     * kegagalan beruntun berikutnya terus bertambah (2m, 4m, 8m, ... maks 60m).
     */
    public function recordFailure(Request $request): int
    {
        $state = $this->getState($request);
        $failures = $state['failures'] + 1;
        $lockedUntil = $state['locked_until'];

        if ($failures >= self::MAX_FREE_ATTEMPTS) {
            $exponent = min(6, $failures - self::MAX_FREE_ATTEMPTS);
            $durationSeconds = min(self::MAX_LOCKOUT_SECONDS, 60 * (2 ** $exponent));
            $lockedUntil = now()->timestamp + $durationSeconds;
        }

        Cache::put(
            $this->throttleKey($request),
            [
                'failures' => $failures,
                'locked_until' => $lockedUntil,
            ],
            self::STATE_TTL_SECONDS
        );

        return $failures;
    }

    public function increment(Request $request): void
    {
        $this->recordFailure($request);
    }

    public function clear(Request $request): void
    {
        Cache::forget($this->throttleKey($request));
    }

    public static function formatDuration(int $seconds): string
    {
        if ($seconds >= 60) {
            $minutes = intdiv($seconds, 60);
            $remSeconds = $seconds % 60;

            return $remSeconds > 0
                ? "{$minutes} menit {$remSeconds} detik"
                : "{$minutes} menit";
        }

        return "{$seconds} detik";
    }

    protected function throttleKey(Request $request): string
    {
        // Kunci berdasarkan IP agar percobaan beruntun dengan payload/email berbeda (mis. injeksi SQL) tetap terhitung
        return 'rubelia_login_guard:'.($request->ip() ?: 'unknown');
    }
}
