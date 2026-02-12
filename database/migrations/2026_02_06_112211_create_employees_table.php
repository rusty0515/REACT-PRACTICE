<?php

use App\Models\User;
use App\Models\Branch;
use App\Models\Department;
use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(Department::class,'department_id')->constrained('departments');
            $table->foreignIdFor(Branch::class,'branch_id')->constrained('branches');
            $table->foreignIdFor(User::class,'user_id')->constrained('users')->cascadeOnDelete()->cascadeOnUpdate();
            $table->string('emp_status');
            $table->string('emp_code')->unique()->index();
            $table->string('emp_contact_num',11)->unique();
            $table->string('emp_emergency_contact_num',11)->unique();

           // $table->unique(['emp_contact_num','emp_emergency_contact_num']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
