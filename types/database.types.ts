export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string | null
                    full_name: string | null
                    avatar_url: string | null
                    grade: string | null
                    school: string | null
                    bio: string | null
                    created_at: string
                }
                Insert: {
                    id: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    grade?: string | null
                    school?: string | null
                    bio?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    grade?: string | null
                    school?: string | null
                    bio?: string | null
                    created_at?: string
                }
            }
            categories: {
                Row: {
                    id: number
                    name: string
                    slug: string
                    description: string | null
                    created_at: string
                }
                Insert: {
                    id?: number
                    name: string
                    slug: string
                    description?: string | null
                    created_at?: string
                }
                Update: {
                    id?: number
                    name?: string
                    slug?: string
                    description?: string | null
                    created_at?: string
                }
            }
            posts: {
                Row: {
                    id: string
                    user_id: string
                    category_id: number | null
                    title: string
                    content: string
                    is_ai_generated: boolean
                    upvotes: number
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    category_id?: number | null
                    title: string
                    content: string
                    is_ai_generated?: boolean
                    upvotes?: number
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    category_id?: number | null
                    title?: string
                    content?: string
                    is_ai_generated?: boolean
                    upvotes?: number
                    created_at?: string
                }
            }
            comments: {
                Row: {
                    id: string
                    user_id: string
                    post_id: string
                    content: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    post_id: string
                    content: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    post_id?: string
                    content?: string
                    created_at?: string
                }
            }
        }
    }
}
