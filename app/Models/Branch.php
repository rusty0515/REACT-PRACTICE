<?php

namespace App\Models;

use App\Models\Employee;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Branch extends Model
{
    protected $table = 'branches';

    protected $fillable = [
        'branch_name'
    ];

    public function employees():HasMany
    {
        return $this->hasMany(Employee::class, 'branch_id');
    }

    protected function branchName(): Attribute
    {
        return new Attribute(
            get: fn($value) => Str::upper($value),
            set: fn($value) => trim(strip_tags($value)),
        );
    }
}
