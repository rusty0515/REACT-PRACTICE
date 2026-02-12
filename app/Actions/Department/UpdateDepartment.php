<?php

namespace App\Actions\Department;

use App\Models\Department;

class UpdateDepartment
{
   public function update(array $data, Department $department)
   {
        $department->update($data);
   }
}
