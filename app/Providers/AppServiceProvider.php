<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Throwable;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->bootstrapServerlessDatabaseIfNeeded();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        if (app()->isProduction()) {
            URL::forceScheme('https');
        }

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(8)
            : null,
        );
    }

    /**
     * Ensure initial schema and seed records exist on fresh Vercel cloud databases.
     */
    protected function bootstrapServerlessDatabaseIfNeeded(): void
    {
        if (app()->runningInConsole()) {
            return;
        }

        if (! isset($_ENV['VERCEL']) && ! isset($_SERVER['VERCEL']) && ! getenv('VERCEL')) {
            return;
        }

        $defaultConn = (string) config('database.default');
        $connTarget = $defaultConn === 'sqlite'
            ? (string) config('database.connections.sqlite.database')
            : (string) (config("database.connections.{$defaultConn}.url") ?: config("database.connections.{$defaultConn}.host"));

        $marker = '/tmp/.rubelia_db_ready_'.md5($defaultConn.'|'.$connTarget);
        if (is_file($marker)) {
            return;
        }

        try {
            if ($defaultConn === 'sqlite' && $connTarget !== '' && ! is_file($connTarget)) {
                @touch($connTarget);
            }

            if (! Schema::hasTable('users')) {
                Artisan::call('migrate', ['--force' => true]);
                Artisan::call('db:seed', ['--force' => true]);
            } elseif (! Schema::hasColumn('class_sessions', 'mentor_checked_in_at')) {
                Artisan::call('migrate', ['--force' => true]);
            }

            @file_put_contents($marker, (string) time());
        } catch (Throwable $e) {
            report($e);
        }
    }
}
