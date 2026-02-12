<?php

namespace App\Imports;

use App\Models\User;
use App\Models\Branch;
use App\Models\Department;
use App\Imports\UsersImportSheet;
use Illuminate\Support\Facades\Hash;
use Maatwebsite\Excel\Concerns\ToModel;
use App\Actions\Import\UserImportAction;
use Maatwebsite\Excel\Concerns\Importable;
use Maatwebsite\Excel\Concerns\SkipsErrors;
use Maatwebsite\Excel\Concerns\SkipsOnError;
use Maatwebsite\Excel\Concerns\SkipsEmptyRows;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;
use Maatwebsite\Excel\Concerns\WithBatchInserts;
use Maatwebsite\Excel\Concerns\WithChunkReading;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class UsersImport implements
    ToModel,
    WithHeadingRow,
    WithValidation,
    SkipsEmptyRows,
    WithChunkReading

    //WithBatchInserts
{
    use Importable;

    private $importedCount = 0;
    private $skippedCount = 0;


    /**
     * @param array $row
     *
     * @return \Illuminate\Database\Eloquent\Model|null
     */
    public function model(array $row)
    {
        // Normalize column names to lowercase and trim
        $row = array_change_key_case($row, CASE_LOWER);
        $row = array_map('trim', $row);

        // dd($row);

        // Get values from the row
        $name = $row['name'] ?? null;
        $email = $row['email'] ?? null;
        $password = $row['password'] ?? null;

        $branchName = $row['branch'] ?? null;
        $departmentName = $row['department'] ?? null;

        $emp_contact_num = $row['contact_number'] ?? null;
        $emp_emergency_contact_num = $row['emergency_contact_num'] ?? null;
        $emp_status = $row['employee_status'] ?? null;

        if (empty($row) || empty($email) || empty($password) || empty($branchName) || empty($departmentName) || empty($emp_contact_num) || empty($emp_emergency_contact_num) || empty($emp_status)) {
            $this->skippedCount++;
            return null;
        }

        // Skip if this is the header row (check if name or email looks like a header)
        if ($name === 'name' || $email === 'email') {
            return null;
        }

        // Validate email format
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->skippedCount++;
            return null;
        }

        $branch = Branch::updateOrCreate([
            'branch_name' => $branchName
        ]);

        $department = Department::updateOrCreate([
            'dept_name' => $departmentName
        ]);

        // Check if user already exists by email
        $existingUser = User::where('email', $email)->first();

        if ($existingUser) {
            $existingUser->update([
                'name' => $name,
                'password' => !empty($password) && $password !== 'password'
                    ? Hash::make($password)
                    : Hash::make($existingUser->password),
            ]);

            $this->importedCount++;
            return null;
        }

        // Create new user
        $this->importedCount++;

        $newUser = User::updateOrCreate([
            'name' => $name,
            'email' => $email,
            'password' => !empty($password) && $password !== 'password'
                ? Hash::make($password)
                : Hash::make('password123'),
        ]);

        $newUser->employees()->updateOrCreate([
            'department_id' => $department->id,
            'branch_id' => $branch->id,
            'emp_status' => $emp_status, 
            'emp_code' => mt_rand(1000, 9999),
            'emp_contact_num' => $emp_contact_num,
            'emp_emergency_contact_num' => $emp_emergency_contact_num
        ]);

        return $newUser;
    }

   

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'password' => 'nullable|string|min:8',
        ];
    }

    // public function batchSize(): int
    // {
    //     return 10;
    // }

    public function chunkSize(): int
    {
        return 1000;
    }

    public function customValidationMessages()
    {
        return [
            'name.required' => 'Name field is required.',
            'email.required' => 'Email field is required.',
            'email.email' => 'Email must be a valid email address.',
            'password.min' => 'Password must be at least 6 characters.',
        ];
    }

    public function getImportedCount(): int
    {
        return $this->importedCount;
    }

    public function getSkippedCount(): int
    {
        return $this->skippedCount;
    }

    private function generateEmpCode()
    {

        $lastEmployee = \App\Models\Employee::orderBy('id', 'desc')->first();
        $lastId = $lastEmployee ? $lastEmployee->id : 0;
        return 'EMP' . str_pad($lastId + 1, 6, '0', STR_PAD_LEFT);
    }
}
