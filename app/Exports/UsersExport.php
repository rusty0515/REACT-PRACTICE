<?php

namespace App\Exports;

use App\Models\User;
use App\Trait\UsersExportTrait;
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class UsersExport implements WithMultipleSheets
{
    use Exportable, UsersExportTrait;

    /**
     * @return array
     */
    public function sheets(): array
    {
        return [
            'Basic Info' => new UsersBasicInfoSheet(),
            'Employee Details' => new UsersEmployeeDetailsSheet(),
        ];
    }
}