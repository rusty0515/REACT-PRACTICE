import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm} from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import DepartmentController from "@/actions/App/Http/Controllers/DepartmentController";
import TaskForm from '../../components/TaskComponents/form';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Departments',
        href: '/departments',
    },
    {
        title: 'Create Department',
        href: '/department/create',
    },
];

export default function Create() {
    const { data, setData, post, errors, processing, submit } = useForm({
       dept_name: ''
    });


    function submitTask(e) {
        e.preventDefault()
        submit(DepartmentController.store());
    }


    // function submit(e) {
    //     e.preventDefault()
    //     post('/tasks')
    // }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Task" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <form onSubmit={submitTask} className="space-y-4">
                    <div>
                        <Input
                            type="text"
                            name="title"
                            placeholder="Task Title"
                            // value={data.title}
                            onChange={e => setData('dept_name', e.target.value)}
                        />
                        <InputError message={errors.dept_name} />
                    </div>

                    

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Creating...' : 'Create Department'}
                    </Button>
                </form>

                {/* <TaskForm mode="create"/> */}


            </div>
        </AppLayout>
    );
}