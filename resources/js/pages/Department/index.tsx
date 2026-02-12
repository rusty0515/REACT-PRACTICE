
import AppLayout from '@/layouts/app-layout';

import { type BreadcrumbItem, type Departments } from '@/types';
import { Head, Link, useForm, } from '@inertiajs/react';
import DepartmentController from "@/actions/App/Http/Controllers/DepartmentController";

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";



interface Props{
    departments: Departments[]
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Departments',
        href: '/departments',
    },
];

export default function index({ departments }:Props) {


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Departments" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Link href={DepartmentController.create()}>Create Department</Link>
                <Table>
                    <TableCaption>A list of your Department.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Department Name</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {departments.map((dept) => (
                            <TableRow key={dept.id}>
                                <TableCell>{dept.dept_name}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
