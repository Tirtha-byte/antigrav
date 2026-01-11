"use client";

import Link from "next/link";
import { BookOpen, Briefcase, GraduationCap, School, Globe, Heart, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { useClickSound } from "@/hooks/use-click-sound";
import { usePathname } from "next/navigation";
import { LayoutDashboard } from "lucide-react";

const categories = [
    { name: "School Advice", slug: "school-advice", icon: School },
    { name: "College & Career", slug: "college-career", icon: Briefcase },
    { name: "Study Tips", slug: "study-tips", icon: BookOpen },
    { name: "Exams & Tests", slug: "exams", icon: GraduationCap },
    { name: "Abroad Studies", slug: "abroad-studies", icon: Globe },
    { name: "Life & Stress", slug: "life-stress", icon: Heart },
];

export function Sidebar({ className }: { className?: string }) {
    const playClick = useClickSound();
    const pathname = usePathname();
    const isHomePage = pathname === "/";

    return (
        <div className={cn("pb-12", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Discover
                    </h2>
                    <div className="space-y-1">
                        <Link href="/" onClick={playClick}>
                            <Button
                                variant={pathname === "/" ? "secondary" : "ghost"}
                                className="w-full justify-start transition-all hover:scale-105 hover:shadow-md"
                            >
                                <LayoutDashboard className="mr-2 h-4 w-4" />
                                Home
                            </Button>
                        </Link>
                        <Link href="/forum" onClick={playClick}>
                            <Button
                                variant={pathname.startsWith("/forum") ? "secondary" : "ghost"}
                                className="w-full justify-start transition-all hover:scale-105 hover:shadow-md"
                            >
                                <MessageSquare className="mr-2 h-4 w-4" />
                                Forum
                            </Button>
                        </Link>
                        {/* Old Hot/New buttons could be hidden or moved inside Forum */}
                    </div>
                </div>
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                        Categories
                    </h2>
                    <div className="space-y-1">
                        {categories.map((category) => (
                            <Link key={category.slug} href={`/category/${category.slug}`} onClick={playClick}>
                                <Button
                                    variant="ghost"
                                    className="w-full justify-start transition-all hover:translate-x-1 hover:bg-primary/10 hover:text-primary"
                                >
                                    <category.icon className="mr-2 h-4 w-4" />
                                    {category.name}
                                </Button>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
