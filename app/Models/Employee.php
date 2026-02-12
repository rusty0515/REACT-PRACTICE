<?php

namespace App\Models;

use App\Models\Branch;
use App\Models\Attendance;
use App\Models\Department;
use App\Enums\EmployeeEnum;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Employee extends Model
{
    protected $table = 'employees';

    protected $fillable = [
        'department_id',
        'user_id',
        'emp_status',
        'emp_code',
        'emp_contact_num',
        'emp_emergency_contact_num',
        'branch_id',
    ];


    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function branch():BelongsTo
    {
        return $this->belongsTo(Branch::class, 'branch_id');
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class, 'employee_id');
    }


    /*

    MUTATORS AND ACCESORS
    */

    protected function empStatus(): Attribute
    {
        return new Attribute(
            get: fn($value) => ucfirst($value),
            set: fn($value) => trim(strip_tags($value)),
        );
    }
//    protected function empContactNum(): Attribute
//    {
//        return new Attribute(
//            set: fn($value) => strip_tags($value),
//        );
//    }
//
//    protected function empEmergencyContactNum(): Attribute
//    {
//        return new Attribute(
//            set: fn($value) => strip_tags($value),
//        );
//    }
}
