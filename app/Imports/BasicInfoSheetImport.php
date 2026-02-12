<?php

namespace App\Imports;

use App\Models\User;
use App\Models\Employee;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class BasicInfoSheetImport implements ToCollection, WithHeadingRow
{
    /**
    * @param Collection $collection
    */
    public function collection(Collection $collection)
    {
        // Skip the heading row (handled by WithHeadingRow)
        foreach ($collection as $row) {
            // Skip empty rows
            if (empty($row['name']) || empty($row['email'])) {
                continue;
            }

            // Validate the row data
            $validator = Validator::make($row->toArray(), [
                'name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'created_at' => 'nullable|date',
                'updated_at' => 'nullable|date',
            ]);

            if ($validator->fails()) {
                continue; // Skip invalid rows
            }

            // Update or create user
            User::updateOrCreate(
                ['email' => $row['email']],
                [
                    'name' => $row['name'],
                    'created_at' => isset($row['created_at']) ? Carbon::parse($row['created_at']) : now(),
                    'updated_at' => isset($row['updated_at']) ? Carbon::parse($row['updated_at']) : now(),
                ]
            );
        }
    }

    public function headingRow(): int
    {
        return 1;
    }
}