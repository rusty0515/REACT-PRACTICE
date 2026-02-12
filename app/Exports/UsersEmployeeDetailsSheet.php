<?php

namespace App\Exports;

use App\Models\User;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithTitle;

class UsersEmployeeDetailsSheet implements FromCollection, WithHeadings, ShouldAutoSize, WithTitle
{
    use \App\Trait\UsersExportTrait;

    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return $this->exportUsers();
    }

    public function headings(): array
    {
        return [
            // 'Name',
            // 'Email',
            'Department',
            'Branch',
            'Contact Number',
            'Emergency Contact Number',
            'Employee Status',
            'Employee Code',
            'Created At',
            'Updated At',
        ];
    }

    public function title(): string
    {
        return 'Employee Details';
    }
}