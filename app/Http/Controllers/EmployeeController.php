<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Branch;
use App\Models\Employee;
use App\Models\Department;
use App\Enums\EmployeeEnum;
use Illuminate\Support\Facades\DB;
use App\Actions\Employee\UpdateEmployee;
use App\Actions\Employee\CreateNewEmployee;
use App\Http\Requests\StoreEmployeeRequest;
use App\Http\Requests\UpdateEmployeeRequest;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $getEmployees = Employee::query()
            ->with(['department', 'user', 'branch'])
            ->latest()
            ->get();

        return Inertia::render('Employee/index', [
            'employees' => $getEmployees,
            'statusOptions' => EmployeeEnum::toSelectOptions()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $getDepartments = Department::query()
            ->get();

        $branches= Branch::query()->get();

        return Inertia::render('Employee/create', [
            'departments' => $getDepartments,
            'status' => EmployeeEnum::toSelectOptions(),
            'branches' => $branches
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreEmployeeRequest $request, CreateNewEmployee $action)
    {
        DB::beginTransaction();

        try {
            $validatedData = $request->validated();

            //dd($validatedData);

            $action->create($validatedData);

            DB::commit();

            
        } catch (\Exception $e) {
            DB::rollBack();
            throw $e;
        }

        return to_route('employees.index')->with('success', 'Employee created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Employee $employee)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Employee $employee)
    {
        $employee->load(['department', 'user', 'branch']);

        $departments = Department::query()->get();
        $branches = Branch::query()->get();
        $status = EmployeeEnum::toSelectOptions();

        return Inertia::render('Employee/edit', [
            'employee' => $employee,
            'departments' => $departments,
            'status' => $status,
            'branches' => $branches
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateEmployeeRequest $request, Employee $employee, UpdateEmployee $action)
    {
        DB::beginTransaction();

        try {

            $action->update($request->validated(), $employee);

            DB::commit();
        } catch (\Exception $e) {

            DB::rollBack();

            throw $e;
        }

        return to_route('employees.index')->with('success', 'Employee updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Employee $employee)
    {
        abort_if(! auth()->user()->hasRole('admin'), 403);

        User::query()->where('id', $employee->user_id)->delete();

        return to_route('employees.index');
    }
}
