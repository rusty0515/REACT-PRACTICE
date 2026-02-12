<?php

namespace App\Trait;

use Illuminate\Support\Collection;
use App\Models\User;
trait UsersExportTrait
{
    protected function exportUsers(): Collection
    {
        return User::query()
            ->with(['employees.department', 'employees.branch'])
            ->get()
            ->map(function ($user) {
                // Get the first employee or null
                $employee = $user->employees->first();

                // Extract employee data safely
                $department = $employee->department->dept_name ?? 'N/A';
                $branch = $employee->branch->branch_name ?? 'N/A';

                // Get all contact numbers from all employees
                $contactNumbers = $user->employees
                    ->pluck('emp_contact_num')
                    ->filter() // Remove null/empty values
                    ->unique() // Remove duplicates
                    ->values()
                    ->toArray();

                // Get all emergency contact numbers
                $emergencyContactNumbers = $user->employees
                    ->pluck('emp_emergency_contact_num')
                    ->filter()
                    ->unique()
                    ->values()
                    ->toArray();

                return [
                    // 'name' => $user->name,
                    // 'email' => $user->email,
                    'department' => $department,
                    'branch' => $branch,
                    'contact_numbers' => implode(', ', $contactNumbers) ?: 'N/A',
                    'emergency_contact_numbers' => implode(', ', $emergencyContactNumbers) ?: 'N/A',
                    'employee_status' => $employee->emp_status ?? 'N/A',
                    'employee_code' => $employee->emp_code ?? 'N/A',
                    'created_at' => $user->created_at,
                    'updated_at' => $user->updated_at,
                ];
            });
    }
}
