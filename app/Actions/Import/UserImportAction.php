<?php

namespace App\Actions\Import;

use App\Models\Branch;
use App\Models\Department;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class UserImportAction
{
    /**
     * Create a new class instance.
     */

    public function processImport(Collection $chunk)
    {
        DB::transaction(function () use ($chunk) {
            foreach ($chunk as $row) {
               // $this->processRow($row->toArray());
            }
        });
    }

    
}
