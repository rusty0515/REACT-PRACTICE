<?php

namespace App\Http\Requests;

use App\Enums\EmployeeEnum;
use Illuminate\Validation\Rule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateEmployeeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        $employeeId = $this->route('employee')->id;
        $userId = $this->route('employee')->user_id;

        return [
            'name' => 'required|min:3|string|max:80',
            'email' => [
                'required',
                'email',
                Rule::unique('users', 'email')->ignore($userId),
            ],
            'password' => 'nullable|min:8|max:24|confirmed',
            'emp_contact_num' => [
                'required',
                'min:11',
                'max:15',
                Rule::unique('employees', 'emp_contact_num')->ignore($employeeId),
            ],
            'branch_id' => 'required',
            'emp_emergency_contact_num' => [
                'required',
                'min:11',
                'max:15',
                Rule::unique('employees', 'emp_emergency_contact_num')->ignore($employeeId),
            ],
            'department_id' => 'required|exists:departments,id',
            'emp_status' => ['required', Rule::in(array_column(EmployeeEnum::cases(), 'value'))],
        ];
    }

  
    /**
     * Get custom validation attribute names.
     */
    public function attributes(): array
    {
        return [
            'name' => 'full name',
            'email' => 'email address',
            'password' => 'password',
            'emp_contact_num' => 'contact number',
            'emp_emergency_contact_num' => 'emergency contact number',
            'department_id' => 'department',
            'emp_status' => 'employee status',
            'branch_id' => 'branch',
        ];
    }

    
}