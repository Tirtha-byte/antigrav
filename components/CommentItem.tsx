'use client';

import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from './ui/button';
import { createComment } from '@/app/actions';
import { MessageSquare, CornerDownRight } from 'lucide-react';

interface CommentItemProps {
    comment: any;
    postId: string;
    currentUser: any;
    level?: number;
}

export function CommentItem({ comment, postId, currentUser, level = 0 }: CommentItemProps) {
    const [isReplyOpen, setIsReplyOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);

    const maxLevel = 6;
    const isMaxLevel = level >= maxLevel;

    if (isCollapsed) {
        return (
            <div className="mt-2 pl-2">
                <button
                    onClick={() => setIsCollapsed(false)}
                    className="text-xs text-muted-foreground hover:text-primary flex items-center gap-2"
                >
                    <Plus className="h-3 w-3" />
                    <span>Show comment from {comment.profiles?.full_name || 'Anonymous'}</span>
                </button>
            </div>
        );
    }

    return (
        <div className={`group relative ${level > 0 ? 'mt-4' : 'mt-6'}`}>
            {/* Threading Line */}
            {level > 0 && (
                <div
                    className="absolute left-[-22px] top-0 bottom-0 w-[2px] bg-muted group-hover:bg-primary/40 transition-colors cursor-pointer"
                    onClick={() => setIsCollapsed(true)}
                    title="Collapse thread"
                />
            )}

            <div className="flex gap-2">
                {/* Avatar area */}
                <div className="flex flex-col items-center">
                    <div className={`rounded-full bg-secondary flex-shrink-0 flex items-center justify-center overflow-hidden border ${level === 0 ? 'w-9 h-9' : 'w-7 h-7'}`}>
                        {comment.profiles?.avatar_url ? (
                            <img src={comment.profiles.avatar_url} alt={comment.profiles.full_name || 'User'} className="w-full h-full object-cover" />
                        ) : (
                            <span className="font-bold text-[10px]">{comment.profiles?.full_name?.[0] || 'A'}</span>
                        )}
                    </div>
                </div>

                <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-xs hover:underline cursor-pointer">{comment.profiles?.full_name || 'Anonymous'}</span>
                        <span className="text-[10px] text-muted-foreground opacity-80">{formatDistanceToNow(new Date(comment.created_at))} ago</span>
                    </div>

                    <div className="text-[13px] leading-relaxed text-foreground/90 whitespace-pre-wrap">
                        {comment.content}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 px-2 text-[11px] font-bold text-muted-foreground hover:bg-muted/50 rounded-md"
                            onClick={() => setIsReplyOpen(!isReplyOpen)}
                        >
                            <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
                            Reply
                        </Button>
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-[11px] font-bold text-muted-foreground hover:bg-muted/50 rounded-md">
                            Share
                        </Button>
                    </div>

                    {isReplyOpen && currentUser && (
                        <div className="mt-3 mb-4">
                            <form action={async (formData) => {
                                setLoading(true);
                                await createComment(formData);
                                setIsReplyOpen(false);
                                setLoading(false);
                            }} className="space-y-2 max-w-xl">
                                <input type="hidden" name="post_id" value={postId} />
                                <input type="hidden" name="parent_id" value={comment.id} />
                                <div className="rounded-lg border bg-card p-2 focus-within:ring-1 focus-within:ring-primary">
                                    <textarea
                                        name="content"
                                        placeholder="What are your thoughts?"
                                        required
                                        className="w-full bg-transparent border-none focus:ring-0 text-sm min-h-[80px] outline-none resize-none"
                                        autoFocus
                                    />
                                    <div className="flex justify-end gap-2 border-t pt-2 mt-2">
                                        <Button type="button" variant="ghost" size="sm" className="h-8 text-xs font-bold rounded-full" onClick={() => setIsReplyOpen(false)}>
                                            Cancel
                                        </Button>
                                        <Button type="submit" size="sm" className="h-8 text-xs font-bold rounded-full bg-primary text-primary-foreground px-4" disabled={loading}>
                                            {loading ? 'Posting...' : 'Comment'}
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>

            {/* Render Replies */}
            {comment.replies && comment.replies.length > 0 && (
                <div className={`${level < maxLevel ? 'ml-[34px]' : 'ml-2'}`}>
                    {comment.replies.map((reply: any) => (
                        <CommentItem
                            key={reply.id}
                            comment={reply}
                            postId={postId}
                            currentUser={currentUser}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

import { Plus } from 'lucide-react';
