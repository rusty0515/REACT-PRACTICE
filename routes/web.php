<?php

use Inertia\Inertia;
use Laravel\Fortify\Features;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BranchController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\ExportController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('tasks', TaskController::class);
    Route::resource('departments', DepartmentController::class);

    Route::resource('posts', PostController::class)->only(['index']);

    Route::resource('employees', EmployeeController::class);

    Route::resource('branches', BranchController::class);

    Route::resource('users', \App\Http\Controllers\UserController::class);
    Route::post('/users/import', [UserController::class, 'import'])->name('users.import');

    Route::get('/excel/export', [ExportController::class, 'export'])->name('excel.export');
});

require __DIR__ . '/settings.php';
