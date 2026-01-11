import { createClient } from "@/utils/supabase/server";
import { PostCard } from "@/components/PostCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function ProfilePage() {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
        return (
            <div className="container py-8 text-center">
                <p>Please log in to view your profile.</p>
            </div>
        );
    }

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    const { data: posts } = await supabase
        .from('posts')
        .select(`
            *,
            profiles (full_name, avatar_url),
            categories (name)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    // Mock Avatar component inline usage if I didn't create it, but I used standard HTML img in CommentSection. 
    // Here I'll use standard structure.

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center gap-6 p-6 bg-card border rounded-xl shadow-sm">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-4 border-background">
                    {profile?.avatar_url ? (
                        <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-3xl font-bold text-primary">{profile?.full_name?.[0]}</span>
                    )}
                </div>
                <div>
                    <h1 className="text-3xl font-bold">{profile?.full_name || user.email}</h1>
                    <p className="text-muted-foreground">{profile?.email || user.email}</p>
                    <div className="mt-2 text-sm text-muted-foreground">
                        {posts?.length || 0} Posts
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-6">My Activity</h2>
            <div className="space-y-6">
                {(!posts || posts.length === 0) ? (
                    <p className="text-muted-foreground">You haven't posted anything yet.</p>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post as any} />
                    ))
                )}
            </div>
        </div>
    );
}
