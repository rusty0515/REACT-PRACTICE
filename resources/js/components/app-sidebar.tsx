import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import TaskController from '@/actions/App/Http/Controllers/TaskController';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, BookMinusIcon, MessageSquareCodeIcon, WarehouseIcon, UserCircleIcon, Building2Icon } from 'lucide-react';
import AppLogo from './app-logo';
import BranchController from '@/actions/App/Http/Controllers/BranchController';
import DepartmentController from '@/actions/App/Http/Controllers/DepartmentController';
import { index } from '@/actions/App/Http/Controllers/EmployeeController';
import UserController from '@/actions/App/Http/Controllers/UserController';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    // {
    //     title: 'Task',
    //     href: TaskController.index(),
    //     icon: BookMinusIcon,
    // },

    // {
    //     title: 'Post',
    //     href: PostController.index(),
    //     icon: MessageSquareCodeIcon,
    // },

    {
        title: 'Deparment',
        href: DepartmentController.index(),
        icon: WarehouseIcon,
    },

    {
        title: 'Branch',
        href: BranchController.index(),
        icon: Building2Icon,
    },
    {
        title: 'Employee',
        href: index(),
        icon: UserCircleIcon,
    },
    //   {
    //     title: 'User',
    //     href: UserController.index(),
    //     icon: UserCircleIcon,
    // },


];



const footerNavItems: NavItem[] = [
    // {
    //     title: 'Repository',
    //     href: 'https://github.com/laravel/react-starter-kit',
    //     icon: Folder,
    // },
    // {
    //     title: 'Documentation',
    //     href: 'https://laravel.com/docs/starter-kits#react',
    //     icon: BookOpen,
    // },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
