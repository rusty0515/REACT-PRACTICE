import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm} from '@inertiajs/react';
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
        title: 'Create Task',
        href: '/tasks/create',
    },
];

export default function Create() {
    // const { data, setData, post, errors, processing, submit } = useForm({
    //     title: '',
    //     description: '',
    // });


    // function submitTask(e) {
    //     e.preventDefault()
    //     submit(TaskController.store());
    // }


    // function submit(e) {
    //     e.preventDefault()
    //     post('/tasks')
    // }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Task" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* <form onSubmit={submitTask} className="space-y-4">
                    <div>
                        <Input
                            type="text"
                            name="title"
                            placeholder="Task Title"
                            // value={data.title}
                            onChange={e => setData('title', e.target.value)}
                        />
                        <InputError message={errors.title} />
                    </div>

                    <div>
                        <Textarea
                            name="description"
                            placeholder="Task Description"
                            // value={data.description}
                            onChange={e => setData('description', e.target.value)}
                        />
                        <InputError message={errors.description} />
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Creating...' : 'Create Task'}
                    </Button>
                </form> */}

                <TaskForm mode="create"/>


            </div>
        </AppLayout>
    );
}