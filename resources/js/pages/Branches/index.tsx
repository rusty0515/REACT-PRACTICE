
import AppLayout from '@/layouts/app-layout';

import { type BreadcrumbItem} from '@/types';
import { Head, Link, useForm, } from '@inertiajs/react';
import BranchController from "@/actions/App/Http/Controllers/BranchController";

import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Branches',
        href: '/branches',
    },
];

export default function index({ branches }:any) {


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Branch" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Link href={BranchController.create()}>Create Branch or Site</Link>
                <Table>
                    <TableCaption>A list of your Branch.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Branch Name</TableHead>
                        
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {branches.map((branch) => (
                            <TableRow key={branch.id}>
                                <TableCell>{branch.branch_name}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
