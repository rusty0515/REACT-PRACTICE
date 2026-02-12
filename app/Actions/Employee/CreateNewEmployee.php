<?php

namespace App\Actions\Employee;

use App\Models\User;
use App\Models\Employee;

class CreateNewEmployee
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }


    public function create(array $validatedData)
    {

        $this->saved($validatedData);

    }

    private function saved(array $validatedData)
    {
        $user = User::create([
            'name' => $validatedData['name'],
            'email' => $validatedData['email'],
            'password' =>  bcrypt($validatedData['password']),
        ]);
       

        Employee::create([
            'department_id' => $validatedData['department_id'],
            'user_id' => $user->id,
            'emp_code' => mt_rand(1000,9999),
            'emp_status' => $validatedData['emp_status'],
            'emp_contact_num' => $validatedData['emp_contact_num'],
            'branch_id' => $validatedData['branch_id'],
            'emp_emergency_contact_num' => $validatedData['emp_emergency_contact_num'],
        ]);

    }
}
