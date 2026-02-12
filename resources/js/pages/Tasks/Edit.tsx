import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import TaskController from "@/actions/App/Http/Controllers/TaskController";
import TaskForm from '../../components/TaskComponents/form';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Tasks',
        href: '/tasks',
    },
    {
        title: 'Edit Task',
        href: '/tasks/edit',
    },
];

export default function Edit( {task }: any) {
    
    const { data, setData, put, errors, processing, submit} = useForm({
        title: task.title || " ",
        description: task.description || " ",
    });


    function submitTask(e) {
        e.preventDefault()
        submit(TaskController.update(task.id));
    }

    // function submit(e) {
    //     e.preventDefault()
    //     put(`/tasks/${task.id}`);
    // }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Task" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* <form onSubmit={submitTask} className="space-y-4">
                    <div>
                        <Input
                            type="text"
                            name="title"
                            placeholder="Task Title"
                            value={data.title}
                            onChange={e => setData('title', e.target.value)}
                        />
                        <InputError message={errors.title} />
                    </div>

                    <div>
                        <Textarea
                            name="description"
                            placeholder="Task Description"
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} />
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Updating...' : 'Update Task'}
                    </Button>
                </form> */}

                <TaskForm mode="edit" task={task} />
            </div>
        </AppLayout>
    );
}