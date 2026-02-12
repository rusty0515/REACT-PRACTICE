import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm} from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import BranchController from '@/actions/App/Http/Controllers/BranchController';



const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Branches',
        href: '/branches',
    },
    {
        title: 'Create Branch',
        href: '/branch/create',
    },
];

export default function Create() {
    const { data, setData, post, errors, processing, submit } = useForm({
       branch_name: ''
    });


    function submitTask(e) {
        e.preventDefault()
        submit(BranchController.store());
    }


    // function submit(e) {
    //     e.preventDefault()
    //     post('/tasks')
    // }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Branch" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <form onSubmit={submitTask} className="space-y-4">
                    <div>
                        <Input
                            type="text"
                            name="branch_name"
                            placeholder="Branch name"
                            // value={data.title}
                            onChange={e => setData('branch_name', e.target.value)}
                        />
                        <InputError message={errors.branch_name} />
                    </div>

                    

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Creating...' : 'Create Branch'}
                    </Button>
                </form>

                {/* <TaskForm mode="create"/> */}


            </div>
        </AppLayout>
    );
}