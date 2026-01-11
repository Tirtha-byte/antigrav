import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/PostCard";
import { CommentSection } from "@/components/CommentSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
};

export default async function PostPage({ params }: PageProps) {
    const { id } = await params;
    const supabase = await createClient();

    const { data: post, error } = await supabase
        .from("posts")
        .select(`
            *,
            profiles (full_name, avatar_url),
            categories (name)
        `)
        .eq("id", id)
        .single();

    if (error || !post) {
        notFound();
    }

    const { data: comments } = await supabase
        .from("comments")
        .select(`
            *,
            profiles (full_name, avatar_url)
        `)
        .eq("post_id", id)
        .order("created_at", { ascending: true });

    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    return (
        <div className="max-w-3xl mx-auto py-4">
            <Link href="/forum">
                <Button variant="ghost" className="mb-4 pl-0 hover:pl-0 hover:bg-transparent text-muted-foreground hover:text-primary">
                    <ChevronLeft className="mr-1 h-4 w-4" />
                    Back to Feed
                </Button>
            </Link>

            <PostCard post={post as any} />

            <div className="mt-8 px-4 sm:px-0">
                <CommentSection
                    comments={comments as any || []}
                    postId={post.id}
                    currentUser={user}
                />
            </div>
        </div>
    );
}
