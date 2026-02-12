
import AppLayout from '@/layouts/app-layout';

import { type BreadcrumbItem, type Tasks } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from "@/components/ui/button"
import { can } from "@/lib/can";
import TaskController from "@/actions/App/Http/Controllers/TaskController";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface Props {
    tasks: Tasks[];
}
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: '/tasks',
    },
];

export default function Index({ tasks }: Props) {

    const { delete: destroy} = useForm();

    const handleDelete = (slug: string) => {
        if (confirm("Are you sure you want to delete this task?")) {
            destroy(TaskController.destroy(slug));
        }
    }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                {can('create tasks') && <Link href={TaskController.create()}>Create Task</Link>}

                <Table>
                    <TableCaption>A list of your tasks.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead className="w-[100px]">Task Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Action</TableHead>

                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>{task.user.name}</TableCell>
                                <TableCell className="font-medium">{ task.title }</TableCell>
                                <TableCell>{task.description}</TableCell>
                                <TableCell>

                                   {can('update tasks') && <Link href={TaskController.edit(task.slug)} as="button"> Edit Task</Link>}
                                   {can('delete tasks') && <Button variant="destructive" onClick={() => handleDelete(task.slug)}>Delete Task</Button>}

                                </TableCell>

                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </AppLayout>
    );
}
