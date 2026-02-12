
import AppLayout from '@/layouts/app-layout';

import { type BreadcrumbItem, type Tasks } from '@/types';
import { Head, Link, useForm, } from '@inertiajs/react';
import { can } from "@/lib/can";
import PostController from "@/actions/App/Http/Controllers/PostController";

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
        title: 'Posts',
        href: '/posts',
    },
];

export default function index() {


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Posts" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                this is post index page
            </div>
        </AppLayout>
    );
}
