<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class MentorLeaveRequest extends Model
{
    protected $fillable = [
        'mentor_id',
        'study_class_id',
        'category',
        'session_date',
        'end_date',
        'reschedule_date',
        'reschedule_start_time',
        'reschedule_end_time',
        'reason',
        'status',
        'substitute_user_id',
        'reviewed_by',
        'reviewed_at',
        'review_note',
    ];

    protected function casts(): array
    {
        return [
            'session_date' => 'date:Y-m-d',
            'end_date' => 'date:Y-m-d',
            'reschedule_date' => 'date:Y-m-d',
            'reviewed_at' => 'datetime',
        ];
    }

    /**
     * Pengajuan mentor berstatus disetujui yang mencakup ketidakhadiran pada tanggal $date.
     *
     * @param  Builder<self>  $query
     * @return Builder<self>
     */
    public function scopeActiveAbsenceOn(Builder $query, string $date): Builder
    {
        return $query
            ->where('status', 'approved')
            ->where(function (Builder $q) use ($date) {
                $q->where(function (Builder $sub) use ($date) {
                    $sub->whereIn('category', ['izin', 'ganti_jadwal'])
                        ->whereDate('session_date', $date);
                })->orWhere(function (Builder $sub) use ($date) {
                    $sub->where('category', 'cuti')
                        ->whereDate('session_date', '<=', $date)
                        ->whereDate('end_date', '>=', $date);
                });
            });
    }

    /** @return BelongsTo<User, $this> */
    public function mentor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'mentor_id');
    }

    /** @return BelongsTo<StudyClass, $this> */
    public function studyClass(): BelongsTo
    {
        return $this->belongsTo(StudyClass::class);
    }

    /** @return BelongsTo<User, $this> */
    public function substitute(): BelongsTo
    {
        return $this->belongsTo(User::class, 'substitute_user_id');
    }

    /** @return BelongsTo<User, $this> */
    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}
