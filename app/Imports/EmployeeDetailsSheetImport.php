<?php

namespace App\Imports;

use App\Models\User;
use App\Models\Branch;
use App\Models\Employee;
use App\Models\Department;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class EmployeeDetailsSheetImport implements ToCollection, WithHeadingRow
{
    /**
    * @param Collection $collection
    */
    public function collection(Collection $collection)
    {
        // Skip the heading row (handled by WithHeadingRow)
        foreach ($collection as $row) {
            // Skip empty rows
            if (empty($row['name']) || empty($row['email'])) {
                continue;
            }

            DB::beginTransaction();
            
            try {
                // Validate the row data
                $validator = Validator::make($row->toArray(), [
                    'name' => 'required|string|max:255',
                    'email' => 'required|email|max:255|exists:users,email',
                    'department' => 'nullable|string|max:255',
                    'branch' => 'nullable|string|max:255',
                    'contact_number' => 'nullable|string|max:20',
                    'emergency_contact_number' => 'nullable|string|max:20',
                    'employee_status' => 'nullable|string|in:active,inactive,on-leave,terminated',
                    'employee_code' => 'nullable|string|max:50|unique:employees,emp_code,' . ($row['employee_code'] ?? 'NULL') . ',emp_code',
                    'created_at' => 'nullable|date',
                    'updated_at' => 'nullable|date',
                ]);

                if ($validator->fails()) {
                    DB::rollBack();
                    continue;
                }

                // Find or create user
                $user = User::where('email', $row['email'])->first();
                
                if (!$user) {
                    // Create user if doesn't exist
                    $user = User::create([
                        'name' => $row['name'],
                        'email' => $row['email'],
                        'password' => bcrypt('password'), // Default password
                        'created_at' => isset($row['created_at']) ? Carbon::parse($row['created_at']) : now(),
                        'updated_at' => isset($row['updated_at']) ? Carbon::parse($row['updated_at']) : now(),
                    ]);
                }

                // Find or create department
                $departmentId = null;
                if (!empty($row['department']) && $row['department'] !== 'N/A') {
                    $department = Department::firstOrCreate(
                        ['dept_name' => $row['department']],
                        ['created_at' => now(), 'updated_at' => now()]
                    );
                    $departmentId = $department->id;
                }

                // Find or create branch
                $branchId = null;
                if (!empty($row['branch']) && $row['branch'] !== 'N/A') {
                    $branch = Branch::firstOrCreate(
                        ['branch_name' => $row['branch']],
                        ['created_at' => now(), 'updated_at' => now()]
                    );
                    $branchId = $branch->id;
                }

                // Prepare employee data
                $employeeData = [
                    'user_id' => $user->id,
                    'department_id' => $departmentId,
                    'branch_id' => $branchId,
                    'emp_contact_num' => $row['contact_number'] ?? null,
                    'emp_emergency_contact_num' => $row['emergency_contact_number'] ?? null,
                    'emp_status' => $row['employee_status'] ?? 'active',
                    'emp_code' => $row['employee_code'] ?? null,
                    'created_at' => isset($row['created_at']) ? Carbon::parse($row['created_at']) : now(),
                    'updated_at' => isset($row['updated_at']) ? Carbon::parse($row['updated_at']) : now(),
                ];

                // Update or create employee
                if (!empty($row['employee_code']) && $row['employee_code'] !== 'N/A') {
                    Employee::updateOrCreate(
                        ['emp_code' => $row['employee_code']],
                        $employeeData
                    );
                } else {
                    // Create new employee without specific emp_code
                    Employee::create($employeeData);
                }

                DB::commit();
                
            } catch (\Exception $e) {
                DB::rollBack();
                // Log error or handle exception
                \Log::error('Employee import error: ' . $e->getMessage(), [
                    'row' => $row->toArray(),
                    'error' => $e->getMessage()
                ]);
            }
        }
    }

    public function headingRow(): int
    {
        return 1;
    }
}