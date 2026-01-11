import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea"; // Ensure this component exists or use standard textarea
import { createPost } from "@/app/actions";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";


export default async function SubmitPage() {
    const supabase = await createClient();
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    if (!user) {
        redirect("/login");
    }

    return (
        <div className="container max-w-2xl py-10">
            <Card>
                <CardHeader>
                    <CardTitle>Create a Post</CardTitle>
                    <CardDescription>
                        Share your question, resource, or thought with the community.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={createPost} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="title" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Title</label>
                            <Input
                                id="title"
                                name="title"
                                placeholder="e.g., How do I start studying for Calculus?"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="content" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Content</label>
                            <textarea
                                id="content"
                                name="content"
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="Elaborate on your question..."
                                required
                            />
                        </div>

                        <div className="flex justify-end gap-4">
                            <Button type="submit">Post</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
