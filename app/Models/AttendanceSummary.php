<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AttendanceSummary extends Model
{
    protected $table = 'attendance_summaries';

    protected $fillable = [
        'attendance_id',
        'total_hours',
        'total_late',
        'late_deduction',
    ];

    public function attendance():BelongsTo
    {
        return $this->belongsTo(Attendance::class,'attendance_id');
    }
}
