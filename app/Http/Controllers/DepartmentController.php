<?php

namespace App\Http\Controllers;

use App\Actions\Department\CreateNewDepartment;
use App\Actions\Department\UpdateDepartment;
use App\Models\Department;
use App\Http\Requests\StoreDepartmentRequest;
use App\Http\Requests\UpdateDepartmentRequest;
use Inertia\Inertia;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $getDept = Department::query()
                    ->latest()
                    ->get();
                    
        return Inertia::render('Department/index',[
            'departments' => $getDept,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Department/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreDepartmentRequest $request, CreateNewDepartment $action)
    {
        $action->create($request->validated());

        return to_route('departments.index');

    }

    /**
     * Display the specified resource.
     */
    public function show(Department $department)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Department $department)
    {
        return Inertia::render('Department/edit',[
            'department' => $department,
        ]); 
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateDepartmentRequest $request, Department $department,UpdateDepartment $action)
    {
        $action->update($request->validated(), $department);

        return to_route('departments.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Department $department)
    {
        $department->delete();
        return to_route('departments.index');
    }
}
