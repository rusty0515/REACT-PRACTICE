<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Exports\UsersExport;
use App\Imports\UsersImport;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::query()->with(['employees.branch', 'employees.department'])->take(10)->get();

        return Inertia::render('Users/index', [
            'users' => $users
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Excel::import(new UsersImport, 'users.xlsx');

        // return redirect()->route('users.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }

    public function import(Request $request)
    {
        // Validate the uploaded file
        $request->validate([
            'file' => [
                'required',
                'file',
                'mimes:xlsx,xls,csv,ods',
                'max:10240' // 10MB
            ]
        ]);

        // Check if file was uploaded
        if (!$request->hasFile('file')) {
            return redirect()->back()->withErrors([
                'file' => 'No file was uploaded.',
            ]);
        }

        $file = $request->file('file');
        $import = new UsersImport();

        try {
            // Import the uploaded file - NOT from a static path!
            Excel::import($import, $file);

            return redirect()->route('employees.index')->with('success', 'Employees imported successfully!');
        } catch (\Maatwebsite\Excel\Validators\ValidationException $e) {
            // Handle validation errors
            $failures = $e->failures();

            $errors = [];
            foreach ($failures as $failure) {
                $errors[$failure->row()] = $failure->errors();
            }

            return redirect()->route('employees.index')->with([
                'importErrors' => $errors,
                'message' => 'Some rows failed to import.'
            ]);
        } catch (\Exception $e) {
            return redirect()->route('employees.index')->with('error', 'Error importing file: ' . $e->getMessage());
             
        }
    }


}
