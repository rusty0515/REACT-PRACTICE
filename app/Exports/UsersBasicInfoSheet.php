<?php

namespace App\Exports;

use App\Models\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithTitle;

class UsersBasicInfoSheet implements FromCollection, WithHeadings, ShouldAutoSize, WithTitle
{
    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        return User::query()
            ->select(['name', 'email', 'created_at', 'updated_at'])
            ->get()
            ->map(function ($user) {
                return [
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at,
                    'updated_at' => $user->updated_at,
                ];
            });
    }

    public function headings(): array
    {
        return [
            'Name',
            'Email',
            'Created At',
            'Updated At',
        ];
    }

    public function title(): string
    {
        return 'Basic Info';
    }
}