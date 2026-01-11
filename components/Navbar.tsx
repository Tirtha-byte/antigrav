'use client';

import Link from "next/link";
import { GraduationCap, Search, User, Plus, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { createClient } from "@/utils/supabase/client";
import { ModeToggle } from "./ModeToggle";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const pathname = usePathname();
    const isHomePage = pathname === "/";
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);

            if (user) {
                const { data } = await supabase
                    .from('profiles')
                    .select('full_name')
                    .eq('id', user.id)
                    .single();
                setProfile(data);
            }
        };
        getUser();
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        window.location.href = "/";
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <span className="font-bold inline-block">
                        AI Mentor
                    </span>
                </Link>
                <div className="flex flex-1 items-center space-x-2 justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search questions..."
                                className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400"
                            />
                        </div>
                        <Link href="/stress-check">
                            <Button variant="outline" size="sm" className="gap-2 border-sky-200 text-sky-700 hover:bg-sky-50 dark:border-sky-900/30 dark:text-sky-400 dark:hover:bg-sky-900/20">
                                😌 Stress Check
                            </Button>
                        </Link>
                    </div>
                    <div className="flex items-center gap-2">
                        <ModeToggle />
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link href="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                                    <div className="flex items-center gap-2 bg-muted px-2 py-1 rounded-md">
                                        <User className="h-4 w-4 text-primary" />
                                        <span className="text-sm font-medium hidden md:inline-block">
                                            {profile?.full_name || user.email?.split('@')[0] || 'Student'}
                                        </span>
                                    </div>
                                </Link>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleSignOut}
                                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900/30 dark:text-red-400 dark:hover:bg-red-900/20"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link href="/login">
                                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                        Login
                                    </Button>
                                </Link>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleSignOut}
                                    className="text-muted-foreground hover:text-red-600"
                                >
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Logout
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
