<?php

namespace App\Models;

use App\Models\AttendanceSummary;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Attendance extends Model
{
    protected $table = 'attendances';

    protected $fillable = [
        'employee_id',
        'date',
        'morning_in',
        'morning_out',
        'afternoon_in',
        'afternoon_out',
    ];

    protected $casts = [
        'date' => 'date',
        'morning_in' => 'time',
        'morning_out' => 'time',
        'afternoon_in' => 'time',
        'afternoon_out' => 'time',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    public function summary(): HasOne
    {
        return $this->hasOne(AttendanceSummary::class, 'attendance_id');
    }
}
