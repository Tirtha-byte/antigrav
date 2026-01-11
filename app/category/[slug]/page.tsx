import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
};

const categoryMap: Record<string, string> = {
    'school-advice': 'School Advice',
    'college-career': 'College & Career',
    'study-tips': 'Study Tips',
    'exams': 'Exams & Tests',
    'abroad-studies': 'Abroad Studies',
    'life-stress': 'Life & Stress',
};

export default async function CategoryPage({ params }: PageProps) {
    const { slug } = await params;
    const categoryName = categoryMap[slug];

    if (!categoryName) {
        notFound();
    }

    const supabase = await createClient();

    // First get category ID
    const { data: category } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', slug)
        .single();

    let posts = null;

    if (category) {
        const { data } = await supabase
            .from('posts')
            .select(`
                *,
                profiles (full_name, avatar_url),
                categories (name)
            `)
            .eq('category_id', category.id)
            .order('created_at', { ascending: false });
        posts = data;
    }

    return (
        <div className="max-w-3xl mx-auto w-full">
            <div className="mb-6">
                <Link href="/" className="inline-block mb-4 text-sm text-muted-foreground hover:text-primary">
                    &larr; Back to all posts
                </Link>
                <h1 className="text-3xl font-bold tracking-tight mb-2">{categoryName}</h1>
                <p className="text-muted-foreground">Browse discussions in {categoryName}.</p>
            </div>

            <div className="space-y-6">
                {(!posts || posts.length === 0) ? (
                    <div className="text-center py-12 border rounded-lg bg-muted/50">
                        <p className="text-muted-foreground">No posts in this category yet.</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post as any} />
                    ))
                )}
            </div>
        </div>
    );
}
