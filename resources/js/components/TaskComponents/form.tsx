import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import TaskController from "@/actions/App/Http/Controllers/TaskController";


interface FormProps {
    mode: 'create' | 'edit';
     task?: {
        title: string
        description: string
    }

}

export default function form({ mode, task }: FormProps) {

    const { data, setData, post, errors, processing, submit } = useForm({
        title: task?.title ?? '',
        description: task?.description ?? '',
    });


    function submitTask(e) {
        e.preventDefault()
        if(mode === 'create'){
            submit(TaskController.store());
        }
        if(mode === 'edit'){
            submit(TaskController.update(task.slug));
        }
        
    }

    // function submitTaskEdit(e) {
    //     e.preventDefault()
    //     submit(TaskController.update(task.id));
    // }
    return (
        <form onSubmit={submitTask} className="space-y-4">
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
                {processing ? (
                    mode === 'create' ? 'Creating...' : 'Updating...'
                ) : (
                    mode === 'create' ? 'Create Task' : 'Update Task'
                )}
            </Button>
        </form>
    );

}

