<?php

namespace App\Models;

use App\Attributes\DepartmentAttribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Department extends Model
{
    use DepartmentAttribute;

    protected $table = 'departments';

    protected $fillable = [
        'dept_name'
    ];

    public function employees():HasMany
    {
        return $this->hasMany(Department::class, 'department_id');
    }
    
}
