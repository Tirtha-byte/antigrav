import { createClient } from "@/utils/supabase/server";
import { PostCard } from "@/components/PostCard";
import { Sparkles, MessageSquare, Search, Plus, ArrowBigUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function ForumPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string; search?: string; sort?: string }>;
}) {
    const { category, search, sort } = await searchParams;
    const supabase = await createClient();

    let query = supabase
        .from("posts")
        .select(`
            *,
            profiles (full_name, avatar_url),
            categories (id, name, slug)
        `);

    if (category) {
        query = query.not('categories', 'is', null).eq('categories.slug', category);
    }

    if (search) {
        query = query.ilike('title', `%${search}%`);
    }

    // Sorting logic
    if (sort === 'top') {
        query = query.order('upvotes', { ascending: false });
    } else {
        query = query.order('created_at', { ascending: false });
    }

    const { data: posts, error } = await query;
    const { data: categories } = await supabase.from('categories').select('*');

    return (
        <div className="max-w-4xl mx-auto w-full px-4 py-8">
            <div className="mb-8 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-primary font-semibold tracking-wide uppercase text-sm">
                    <MessageSquare className="h-4 w-4" />
                    Community Forum
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight">
                    Discussions
                </h1>
                <p className="text-muted-foreground text-lg max-w-2xl">
                    Connect with fellow students, share your insights, and get answers to your most pressing questions.
                </p>
            </div>

            {/* Search and Action Row */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <form action="/forum" className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        name="search"
                        placeholder="Search discussions..."
                        className="pl-10 h-11 bg-white dark:bg-slate-900 border-2 focus-visible:ring-primary"
                        defaultValue={search}
                    />
                    {category && <input type="hidden" name="category" value={category} />}
                </form>
                <Link href="/submit">
                    <Button size="lg" className="h-11 px-6 gap-2 shadow-md hover:shadow-lg transition-all rounded-xl">
                        <Plus className="h-5 w-5" />
                        Create Post
                    </Button>
                </Link>
            </div>

            {/* Sorting and Category Row */}
            <div className="flex flex-col gap-6 mb-8">
                {/* Sorting Tabs */}
                <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-xl w-fit border">
                    <Link href={`/forum?sort=latest${category ? `&category=${category}` : ''}${search ? `&search=${search}` : ''}`}>
                        <Button
                            variant={sort !== 'top' ? "secondary" : "ghost"}
                            size="sm"
                            className="rounded-lg h-8 px-4 font-medium"
                        >
                            <Sparkles className="mr-2 h-4 w-4" />
                            New
                        </Button>
                    </Link>
                    <Link href={`/forum?sort=top${category ? `&category=${category}` : ''}${search ? `&search=${search}` : ''}`}>
                        <Button
                            variant={sort === 'top' ? "secondary" : "ghost"}
                            size="sm"
                            className="rounded-lg h-8 px-4 font-medium"
                        >
                            <ArrowBigUp className="mr-2 h-4 w-4" />
                            Top
                        </Button>
                    </Link>
                </div>

                {/* Category Filter Chips */}
                <div className="flex flex-wrap gap-2">
                    <Link href="/forum">
                        <Button
                            variant={!category ? "default" : "outline"}
                            size="sm"
                            className="rounded-full"
                        >
                            All Topics
                        </Button>
                    </Link>
                    {categories?.map((cat: any) => (
                        <Link key={cat.id} href={`/forum?category=${cat.slug}`}>
                            <Button
                                variant={category === cat.slug ? "default" : "outline"}
                                size="sm"
                                className="rounded-full"
                            >
                                {cat.name}
                            </Button>
                        </Link>
                    ))}
                </div>

                <div className="grid gap-6">
                    {(!posts || posts.length === 0) ? (
                        <div className="text-center py-20 border-2 border-dashed rounded-2xl bg-muted/30">
                            <p className="text-muted-foreground text-lg mb-2">The forum is quiet... for now.</p>
                            <p className="text-sm text-muted-foreground">Be the first to share something with the community!</p>
                        </div>
                    ) : (
                        posts.map((post: any) => (
                            <PostCard key={post.id} post={post as any} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
