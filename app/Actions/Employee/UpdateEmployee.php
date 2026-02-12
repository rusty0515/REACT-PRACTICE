<?php

namespace App\Actions\Employee;

use App\Models\User;
use App\Models\Employee;

class UpdateEmployee
{
    public function update(array $validatedData, Employee $employee): void
    {
       // dd($validatedData);
        $this->saveData($validatedData, $employee);
    }

    private function saveData(array $validatedData, Employee $employee): void
    {
        $user = $employee->user_id;

        User::where('id', $user)->update([
            'name' => $validatedData['name'],
            'email' =>  $validatedData['email']
        ]);

        $employee->update([
            'department_id' => $validatedData['department_id'],
            'emp_contact_num' => $validatedData['emp_contact_num'],
            'emp_emeregency_contact_num' => $validatedData['emp_emergency_contact_num'],
            'emp_status' => $validatedData['emp_status']
        ]);
    }
}
