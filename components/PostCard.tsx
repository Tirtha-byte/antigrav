import Link from "next/link";
import { MessageSquare, ArrowBigUp, Share2, Bot } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { upvotePost } from "@/app/actions";

interface PostCardProps {
    post: {
        id: string;
        title: string;
        content: string;
        created_at: string;
        upvotes: number;
        is_ai_generated: boolean;
        profiles: {
            full_name: string | null;
            avatar_url: string | null;
        } | null;
        categories: {
            name: string;
        } | null;
        // Count of comments is usually a separate query or join count, 
        // for MVP we might not have it or just Mock it if not joined.
        // I'll assume we might not have it in the basic query yet or pass it in.
    };
}

export function PostCard({ post }: PostCardProps) {
    return (
        <Card className="mb-4 hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-start gap-4 space-y-0">
                <div className="flex flex-col items-center gap-1">
                    <form action={async () => {
                        'use server';
                        await upvotePost(post.id);
                    }}>
                        <Button type="submit" variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                            <ArrowBigUp className="h-6 w-6" />
                        </Button>
                    </form>
                    <span className="text-sm font-bold text-muted-foreground">{post.upvotes}</span>
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        {post.categories && (
                            <span className="bg-secondary px-2 py-0.5 rounded-full font-medium text-secondary-foreground">
                                {post.categories.name}
                            </span>
                        )}
                        <span>• Posted by {post.profiles?.full_name || "Anonymous"}</span>
                        <span>• {formatDistanceToNow(new Date(post.created_at))} ago</span>
                    </div>
                    <Link href={`/post/${post.id}`}>
                        <h3 className="text-lg font-semibold leading-tight hover:underline decoration-primary">
                            {post.title}
                        </h3>
                    </Link>
                    {post.is_ai_generated && (
                        <div className="mt-2 inline-flex items-center gap-1 rounded-md bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700">
                            <Bot className="h-3 w-3" />
                            Answered by AI
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent className="pl-16 pb-2">
                <p className="text-sm text-muted-foreground line-clamp-3">
                    {post.content}
                </p>
            </CardContent>
            <CardFooter className="pl-16 pt-0">
                <Link href={`/post/${post.id}`}>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Comments
                    </Button>
                </Link>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                </Button>
            </CardFooter>
        </Card>
    );
}
