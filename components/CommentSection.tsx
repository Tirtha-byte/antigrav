'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { createComment } from '@/app/actions';
import { CommentItem } from './CommentItem';

function TextareaSimple({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
        <textarea
            className={`flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        />
    )
}

interface CommentProps {
    comments: any[];
    postId: string;
    currentUser: any;
}

export function CommentSection({ comments, postId, currentUser }: CommentProps) {
    const [loading, setLoading] = useState(false);

    // Build the comment tree
    const buildTree = (comments: any[]) => {
        const map = new Map();
        const roots: any[] = [];

        comments.forEach(comment => {
            map.set(comment.id, { ...comment, replies: [] });
        });

        comments.forEach(comment => {
            if (comment.parent_id && map.has(comment.parent_id)) {
                map.get(comment.parent_id).replies.push(map.get(comment.id));
            } else {
                roots.push(map.get(comment.id));
            }
        });

        return roots;
    };

    const tree = buildTree(comments);

    return (
        <div className="space-y-8 py-6 rounded-2xl">
            <h3 className="text-xl font-bold flex items-center gap-2 px-4 sm:px-0">
                <MessageSquare className="h-5 w-5 text-primary" />
                Comments ({comments.length})
            </h3>

            {currentUser && (
                <div className="mx-4 sm:mx-0 p-4 rounded-xl bg-muted/20 border border-muted focus-within:border-primary/50 transition-colors">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border">
                            {currentUser.user_metadata?.avatar_url ? (
                                <img src={currentUser.user_metadata.avatar_url} alt="User" />
                            ) : (
                                <span className="font-bold text-lg text-primary">{currentUser.email?.[0].toUpperCase()}</span>
                            )}
                        </div>
                        <div className="flex-1">
                            <form action={async (formData) => {
                                setLoading(true);
                                await createComment(formData);
                                setLoading(false);
                            }}>
                                <input type="hidden" name="post_id" value={postId} />
                                <TextareaSimple name="content" placeholder="What are your thoughts?" required />
                                <div className="flex justify-end pt-3">
                                    <Button type="submit" disabled={loading} className="rounded-full px-8 font-bold">
                                        {loading ? 'Posting...' : 'Post Comment'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {!currentUser && (
                <div className="p-4 text-center rounded-xl bg-muted/20 border border-dashed">
                    <p className="text-sm text-muted-foreground">Please <Link href="/login" className="text-primary font-medium hover:underline">sign in</Link> to join the discussion.</p>
                </div>
            )}

            <div className="divide-y divide-muted/50">
                {tree.map((comment) => (
                    <div key={comment.id} className="py-2">
                        <CommentItem
                            comment={comment}
                            postId={postId}
                            currentUser={currentUser}
                        />
                    </div>
                ))}

                {comments.length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-muted-foreground">No comments yet. Start the conversation!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
