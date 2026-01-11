'use client';

import { useChat } from '@ai-sdk/react';
import { Bot, Send, Sparkles, MessageSquare, User as UserIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { useState, useEffect, FormEvent } from 'react';
import { createPost } from '@/app/actions';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export function AskAIBox() {
    const [localInput, setLocalInput] = useState('');
    const [sharing, setSharing] = useState(false);
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);

    const supabase = createClient();
    const router = useRouter();

    const chatOptions: any = {
        api: '/api/chat',
        onError: (err: any) => {
            console.error("AI Chat Error:", err);
        }
    };

    const chatHelpers = useChat(chatOptions) as any;
    const { messages, append, isLoading, error } = chatHelpers;

    useEffect(() => {
        const checkUser = async () => {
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
        checkUser();
    }, []);

    const handleManualSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const textToSubmit = localInput.trim();
        if (!textToSubmit) return;

        setLocalInput('');

        try {
            await append({
                role: 'user',
                content: textToSubmit
            });
        } catch (err) {
            console.error("Append error:", err);
        }
    };

    const handleShareAsPost = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        const lastAssistantMessage = (messages as any[]).findLast((m) => m.role === 'assistant');
        const lastUserMessage = (messages as any[]).findLast((m) => m.role === 'user');

        if (!lastAssistantMessage) return;

        setSharing(true);
        try {
            const formData = new FormData();
            formData.append('title', `Question about: ${lastUserMessage?.content?.substring(0, 50) || 'AI Advice'}...`);
            formData.append('content', `**Question:**\n${lastUserMessage?.content || ''}\n\n**AI Mentor Response:**\n${lastAssistantMessage.content}`);
            formData.append('is_ai_generated', 'true');

            await createPost(formData);
            alert("Shared to forum successfully!");
            router.push('/forum');
        } catch (err) {
            console.error("Error sharing as post:", err);
            alert("Failed to share to forum.");
        } finally {
            setSharing(false);
        }
    };

    const hasMessages = messages.length > 0;
    const lastMessage = messages[messages.length - 1];

    return (
        <Card className="mb-8 border-none bg-sky-100 dark:from-slate-900 dark:to-slate-900/50 shadow-md overflow-hidden relative">
            {!hasMessages ? (
                <div className="p-6">
                    <h2 className="text-xl font-bold mb-2 flex items-center gap-2 text-black">
                        <Sparkles className="h-6 w-6 text-primary" />
                        What would you like to learn today?
                    </h2>
                    <p className="text-black mb-4 font-medium">
                        I can help with homework, career advice, or exam prep.
                    </p>
                    {error && (
                        <div className="mb-4 p-3 bg-red-100 border border-red-200 text-red-700 rounded-md text-sm">
                            AI Error: {error.message || "Something went wrong."}
                        </div>
                    )}
                    <form onSubmit={handleManualSubmit} className="flex gap-2">
                        <Input
                            value={localInput}
                            onChange={(e) => setLocalInput(e.target.value)}
                            placeholder="e.g., How do I prepare for SATs?"
                            className="bg-white border-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-sky-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder:text-slate-400"
                        />
                        <Button type="submit" disabled={isLoading} className="bg-sky-500 text-white hover:bg-sky-600 dark:bg-primary dark:text-primary-foreground">
                            {isLoading ? (
                                <span className="animate-spin mr-2">⏳</span>
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            {isLoading ? 'Thinking...' : 'Ask'}
                        </Button>
                    </form>
                </div>
            ) : (
                <>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bot className="h-5 w-5 text-primary" />
                            AI Conversation
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="max-h-[400px] overflow-y-auto space-y-4">
                        {messages.map((m: any) => (
                            <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
                                <div className={`rounded-lg p-3 max-w-[80%] text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                    <CardFooter>
                        <form onSubmit={handleManualSubmit} className="flex w-full gap-2">
                            <Input
                                value={localInput}
                                onChange={(e) => setLocalInput(e.target.value)}
                                placeholder="Reply..."
                                disabled={isLoading}
                                className="bg-white border-transparent text-slate-900 placeholder:text-slate-400 focus-visible:ring-sky-500"
                            />
                            <Button type="submit" size="icon" disabled={isLoading}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardFooter>
                    {lastMessage?.role === 'assistant' && !isLoading && (
                        <div className="px-6 pb-4 flex flex-col items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="w-full bg-white/50 hover:bg-white border-primary/20 text-primary font-semibold"
                                onClick={handleShareAsPost}
                                disabled={sharing}
                            >
                                <MessageSquare className="mr-2 h-4 w-4" />
                                {sharing ? "Sharing..." : "Share this response to Forum"}
                            </Button>
                            <p className="text-[10px] text-muted-foreground italic text-center">
                                Sharing helps other students learn from this conversation.
                            </p>
                        </div>
                    )}
                </>
            )}
        </Card>
    );
}
