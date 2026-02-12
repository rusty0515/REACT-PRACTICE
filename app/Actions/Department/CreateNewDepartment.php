<?php

namespace App\Actions\Department;

use App\Models\Department;

class CreateNewDepartment
{
   public function create($data)
   {
        Department::create($data);
   }
}
