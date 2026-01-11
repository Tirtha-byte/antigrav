import { AskAIBox } from "@/components/AskAIBox";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, GraduationCap, Sparkles } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="max-w-4xl mx-auto w-full px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16 space-y-6">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 animate-pulse">
            <Sparkles className="h-4 w-4" />
            AI-Powered Student Community
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-sky-500 pb-2">
          Your Personal AI Mentor
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Stuck on a problem? Need career advice? Ask our AI and share insights with a community of thousands of students.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/forum">
            <Button size="lg" className="h-12 px-8 text-lg rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              Explore Forum <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full border-2">
              Join Community
            </Button>
          </Link>
        </div>
      </div>

      {/* AI Chat Section */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative">
          <AskAIBox />
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-24">
        <div className="p-6 rounded-2xl border bg-card/50 backdrop-blur hover:bg-card transition-colors">
          <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center mb-4 text-sky-600">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Student Forum</h3>
          <p className="text-muted-foreground">Engage in deep discussions with peers across various categories.</p>
        </div>
        <div className="p-6 rounded-2xl border bg-card/50 backdrop-blur hover:bg-card transition-colors">
          <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4 text-purple-600">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">AI Guidance</h3>
          <p className="text-muted-foreground">Get instant help with homework, exams, and career planning.</p>
        </div>
        <div className="p-6 rounded-2xl border bg-card/50 backdrop-blur hover:bg-card transition-colors">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-bold mb-2">Resource Sharing</h3>
          <p className="text-muted-foreground">Easily share AI responses as community posts to help others learn.</p>
        </div>
      </div>
    </div>
  );
}
