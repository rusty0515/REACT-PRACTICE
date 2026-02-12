import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { index, update } from "@/actions/App/Http/Controllers/EmployeeController";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectLabel, SelectGroup } from "@/components/ui/select"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Employees',
        href: index(),
    },
    {
        title: 'Edit Employee',
        href: '/Employee/edit',
    },
];

export default function Edit({ employee, departments, status, branches }: any) {

    const { data, setData, post, errors, processing, submit } = useForm({
        name: employee.user.name,
        email: employee.user.email,
        emp_status: employee.emp_status,
        emp_contact_num: employee.emp_contact_num,
        emp_emergency_contact_num: employee.emp_emergency_contact_num,
        // password_confirmation: '', 
        department_id: employee.department_id,
        branch_id: employee.branch_id,
    });



    function submitTask(e) {
        e.preventDefault()
        submit(update(employee.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Task" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">

                <form onSubmit={submitTask} className="space-y-4">
                    <div>
                        <Input
                            type="text"
                            name="name"
                            placeholder="fullname"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div>
                        <Input
                            type="email"
                            name="email"
                            placeholder="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} />
                    </div>


                    <div>
                        <Select
                            name="department_id"
                            value={data.department_id.toString()}
                            onValueChange={(value) => setData('department_id', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Select Departments</SelectLabel>
                                    {departments.map((department) => (
                                        <SelectItem key={department.id} value={department.id.toString()}>
                                            {department.dept_name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.department_id} />
                    </div>


                    <div>
                        <Select
                            name="branch_id"
                            value={data.branch_id.toString()}
                            onValueChange={(value) => setData('branch_id', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select branch" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Select Branch</SelectLabel>
                                    {branches.map((branch) => (
                                        <SelectItem key={branch.id} value={branch.id.toString()}>
                                            {branch.branch_name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.branch_id} />
                    </div>

                    <div>
                        <Select
                            name="emp_status"
                            value={data.emp_status}
                            onValueChange={(value) => setData('emp_status', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select employee status">
                                    {status.find(s => s.value.toString() === data.emp_status?.toString())?.label || "Select employee status"}
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Select Employee Status</SelectLabel>
                                    {status.map((stat) => (
                                        <SelectItem
                                            key={stat.value}
                                            value={stat.value}
                                        >
                                            {stat.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputError message={errors.emp_status} />
                    </div>



                    <div>
                        <Input
                            type="number"
                            name="emp_contact_num"
                            placeholder="contact number"
                            value={data.emp_contact_num}
                            onChange={e => setData('emp_contact_num', e.target.value)}
                        />
                        <InputError message={errors.emp_contact_num} />
                    </div>

                    <div>
                        <Input
                            type="number"
                            name="emp_emergency_contact_num"
                            placeholder="emergency contact number"
                            value={data.emp_emergency_contact_num}
                            onChange={e => setData('emp_emergency_contact_num', e.target.value)}
                        />
                        <InputError message={errors.emp_emergency_contact_num} />
                    </div>

                    <Button
                        type="submit"
                        disabled={processing}
                    >
                        {processing ? 'Updating...' : 'Edit Employee'}
                    </Button>
                </form>



            </div>
        </AppLayout>
    );
}