'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Building2,
    Search,
    ListTodo,
    Bookmark,
    Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Sidebar() {
    const pathname = usePathname();

    const routes = [
        { href: '/', label: 'Overview', icon: Building2 },
        { href: '/companies', label: 'Companies', icon: Search },
        { href: '/lists', label: 'My Lists', icon: ListTodo },
        { href: '/saved', label: 'Saved Searches', icon: Bookmark },
    ];

    return (
        <div className="flex flex-col h-full w-64 border-r bg-background/50 backdrop-blur-md px-3 py-4">
            <div className="flex items-center gap-2 px-2 mb-8 mt-2">
                <div className="bg-primary text-primary-foreground p-1 rounded">
                    <Building2 size={24} />
                </div>
                <span className="font-semibold text-lg tracking-tight">SignalVC</span>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto">
                {routes.map((route) => {
                    const active = pathname === route.href || pathname.startsWith(`${route.href}/`);
                    return (
                        <Link key={route.href} href={route.href}>
                            <Button
                                variant={active ? 'secondary' : 'ghost'}
                                className={cn(
                                    'w-full justify-start gap-2',
                                    active ? 'font-medium' : 'text-muted-foreground'
                                )}
                            >
                                <route.icon size={18} />
                                {route.label}
                            </Button>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-auto px-2">
                <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground">
                    <Settings size={18} />
                    Settings
                </Button>
            </div>
        </div>
    );
}
