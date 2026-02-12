<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreEmployeeRequest extends FormRequest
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
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => 'required|min:3|string|max:80',
            'email'=> 'email|required|unique:users,email',
            'password' => 'required|min:8|max:24',
            'emp_contact_num' => 'required|min:11|unique:employees,emp_contact_num',
            'emp_emergency_contact_num' => 'required|min:11|unique:employees,emp_emergency_contact_num',
            'department_id' => 'required|exists:departments,id',
            'emp_status' => 'required',
            'branch_id' => 'required'
            //'password_confirmation' => 'min:8|max:24|confirmed',
        ];
    }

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
            'branch_id' => 'branch'
        ];
    }
}
