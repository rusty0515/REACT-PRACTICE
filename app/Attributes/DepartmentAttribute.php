<?php

namespace App\Attributes;

use Illuminate\Support\Str;
use Illuminate\Database\Eloquent\Casts\Attribute;

trait DepartmentAttribute
{
    protected function deptName():Attribute
    {
        return Attribute::make(
            get: fn ($value) => Str::upper($value),
            set: fn($value) => Str::lower(strip_tags($value))
        );
    }
}
