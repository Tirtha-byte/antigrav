'use server'

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(formData: FormData) {
    const supabase = await createClient();

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const category_id = formData.get("category_id");
    const is_ai_generated = formData.get("is_ai_generated") === "true";
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
        throw new Error("User not authenticated");
    }

    const postData: any = {
        title,
        content,
        user_id: user.id,
        is_ai_generated,
    };

    // Ensure category_id is only added if it's a valid number
    if (category_id && category_id !== "" && !isNaN(Number(category_id))) {
        postData.category_id = Number(category_id);
    }

    const { error } = await supabase.from("posts").insert(postData);

    if (error) {
        console.error("Full SQL Error:", error);
        // Throwing here will still cause a 500, but we can return instead if we want to handle in UI
        throw new Error(`Failed to create post: ${error.message}`);
    }

    revalidatePath("/forum");
    redirect("/forum");
}

export async function createComment(formData: FormData) {
    const supabase = await createClient();

    const content = formData.get("content") as string;
    const post_id = formData.get("post_id") as string;
    const parent_id = formData.get("parent_id") as string; // Optional for replies
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
        throw new Error("User not authenticated");
    }

    const { error } = await supabase.from("comments").insert({
        content,
        post_id,
        user_id: user.id,
        parent_id: parent_id || null,
    });

    if (error) {
        console.error("Error creating comment:", error);
        throw new Error("Failed to create comment");
    }

    revalidatePath(`/post/${post_id}`);
}

export async function upvotePost(postId: string) {
    // In a real app we'd track votes to prevent duplicates, but for MVP:
    // We'll just increment. Real implementation needs a votes table.
    // However, schema didn't specify votes table, just upvotes count.
    // I'll leave as TODO or simple increment.
    const supabase = await createClient();

    // Naive increment: This does not prevent multiple votes from same user without a 'votes' table.
    // Ideally we would check a 'votes' table.
    // We are calling an RPC function ideally, but simple update works if RLS allows.
    // Since we don't have RPC or votes table, we unfortunately can't do this reliably without race conditions or auth limits.
    // However, to satisfy "make it work":

    // We will attempt to increment directly.
    const { error } = await supabase.rpc('increment_upvote', { row_id: postId });

    // If RPC doesn't exist, we fall back to a less safe fetch-and-update (race condition prone).
    if (error) {
        // Fallback: Fetch current, then update + 1
        const { data: post } = await supabase.from('posts').select('upvotes').eq('id', postId).single();
        if (post) {
            await supabase.from('posts').update({ upvotes: (post.upvotes || 0) + 1 }).eq('id', postId);
        }
    }

    revalidatePath("/");
    revalidatePath(`/post/${postId}`);
}
