<?php

namespace App\Http\Controllers;

use App\Exports\UsersExport;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;

class ExportController extends Controller
{
    public function export()
    {
       // dd('hi');
        $fileName = 'employees.xlsx';

        return Excel::download(new UsersExport,$fileName);
        //return (new UsersExport())->download($fileName);
    }
}
