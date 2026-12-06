<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class PublicFileStorage
{
    public static function store(UploadedFile $file, string $folder): string
    {
        $token = (string) env('BLOB_READ_WRITE_TOKEN', '');

        if ($token !== '') {
            $ext = strtolower($file->getClientOriginalExtension() ?: $file->extension() ?: 'bin');
            $pathname = trim($folder, '/').'/'.Str::uuid()->toString().'.'.$ext;
            $mime = $file->getMimeType() ?: 'application/octet-stream';

            $response = Http::withToken($token)
                ->withHeaders([
                    'x-api-version' => '7',
                    'x-content-type' => $mime,
                ])
                ->withBody($file->getContent(), $mime)
                ->put('https://blob.vercel-storage.com/'.$pathname);

            if ($response->successful() && $response->json('url')) {
                return (string) $response->json('url');
            }

            throw new RuntimeException('Gagal mengunggah berkas ke penyimpanan awan.');
        }

        return (string) $file->store($folder, 'public');
    }

    public static function delete(?string $path): void
    {
        if (! $path) {
            return;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            $token = (string) env('BLOB_READ_WRITE_TOKEN', '');
            if ($token !== '') {
                Http::withToken($token)
                    ->withHeaders(['x-api-version' => '7'])
                    ->post('https://blob.vercel-storage.com/delete', [
                        'urls' => [$path],
                    ]);
            }

            return;
        }

        Storage::disk('public')->delete($path);
    }

    public static function url(?string $path): ?string
    {
        if (! $path) {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return '/storage/'.ltrim($path, '/');
    }
}
