'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ChevronLeft, RotateCcw, Smile, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const questions = [
    { id: 'q1', text: "Overwhelmed by your workload?" },
    { id: 'q2', text: "Unable to relax even during breaks?" },
    { id: 'q3', text: "Anxious about exams or your future?" },
    { id: 'q4', text: "Irritable or short-tempered?" },
    { id: 'q5', text: "Unable to concentrate properly?" },
    { id: 'q6', text: "Physically tired even after sleeping?" },
    { id: 'q7', text: "Like you are falling behind others?" },
    { id: 'q8', text: "Like you have no one to talk to?" },
];

const options = [
    { value: 0, label: "Never" },
    { value: 1, label: "Sometimes" },
    { value: 2, label: "Often" },
    { value: 3, label: "Almost always" },
];

export default function StressCheckPage() {
    const [responses, setResponses] = useState<Record<string, number>>({});
    const [result, setResult] = useState<{ score: number; level: string; verdict: string; color: string } | null>(null);

    const handleOptionChange = (qId: string, value: number) => {
        setResponses(prev => ({ ...prev, [qId]: value }));
    };

    const calculateStress = () => {
        const score = Object.values(responses).reduce((sum, val) => sum + val, 0);
        let level = '';
        let verdict = '';
        let color = '';

        if (score <= 6) {
            level = 'Low Stress';
            verdict = 'You seem to be managing stress well. Keep your routine balanced.';
            color = 'bg-green-500';
        } else if (score <= 12) {
            level = 'Mild Stress';
            verdict = 'You have some stress — totally normal for students. A few small changes can help.';
            color = 'bg-yellow-500';
        } else if (score <= 18) {
            level = 'High Stress';
            verdict = "You're experiencing high stress. Consider slowing down, adjusting workload, and talking to someone you trust.";
            color = 'bg-orange-500';
        } else {
            level = 'Very High Stress';
            verdict = "You're under a lot of stress. You deserve support. Please consider talking to a trusted person or a professional.";
            color = 'bg-red-500';
        }

        setResult({ score, level, verdict, color });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const reset = () => {
        setResponses({});
        setResult(null);
    };

    const allAnswered = Object.keys(responses).length === questions.length;

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="icon">
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Student Stress Check</h1>
                    <p className="text-muted-foreground">This is a self-reflection tool, not a medical diagnosis.</p>
                </div>
            </div>

            {result && (
                <Card className="border-none shadow-lg overflow-hidden bg-white dark:bg-slate-900">
                    <CardHeader className={cn("text-white p-8", result.color)}>
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle className="text-2xl mb-1">Your Stress Level: {result.level}</CardTitle>
                                <CardDescription className="text-white/80">Overall assessment based on your responses</CardDescription>
                            </div>
                            <div className="text-4xl font-bold">{result.score} / 24</div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Smile className="h-5 w-5 text-primary" />
                                Our Verdict
                            </h3>
                            <p className="text-xl leading-relaxed text-slate-700 dark:text-slate-300 italic font-medium">
                                "{result.verdict}"
                            </p>
                            <div className="pt-4 p-4 bg-muted/30 rounded-lg flex items-start gap-3 border border-dashed text-sm">
                                <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                                <p className="text-muted-foreground italic">
                                    Disclaimer: This tool does not provide medical advice or diagnosis. It is only for self-reflection.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    Overall stress level
                                </h3>
                                <div className="relative pt-4 pb-4 flex justify-center">
                                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl -z-10 scale-150" />
                                    <svg className="w-56 h-56 transform -rotate-90 drop-shadow-xl">
                                        <circle
                                            cx="112"
                                            cy="112"
                                            r="95"
                                            stroke="currentColor"
                                            strokeWidth="18"
                                            fill="transparent"
                                            className="text-slate-100 dark:text-slate-800"
                                        />
                                        <circle
                                            cx="112"
                                            cy="112"
                                            r="95"
                                            stroke="currentColor"
                                            strokeWidth="18"
                                            strokeDasharray={2 * Math.PI * 95}
                                            strokeDashoffset={2 * Math.PI * 95 * (1 - result.score / 24)}
                                            strokeLinecap="round"
                                            fill="transparent"
                                            className={cn("transition-all duration-1000",
                                                result.score <= 6 ? "text-green-500" :
                                                    result.score <= 12 ? "text-yellow-500" :
                                                        result.score <= 18 ? "text-orange-500" : "text-red-500")
                                            }
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                                        <span className="text-4xl font-black text-slate-900 dark:text-white">{Math.round((result.score / 24) * 100)}%</span>
                                        <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Stress Used</span>
                                    </div>
                                </div>
                                <div className="space-y-4 px-4">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                        <span>Total Score</span>
                                        <span>{result.score} / 24</span>
                                    </div>
                                    <div className="relative">
                                        <div className="h-6 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex border border-slate-200 dark:border-slate-700 p-1">
                                            <div className="h-full bg-green-500/80 rounded-l-full" style={{ width: '25%' }}></div>
                                            <div className="h-full bg-yellow-500/80" style={{ width: '25%' }}></div>
                                            <div className="h-full bg-orange-500/80" style={{ width: '25%' }}></div>
                                            <div className="h-full bg-red-500/80 rounded-r-full" style={{ width: '25%' }}></div>
                                        </div>
                                        <div
                                            className="absolute top-[-8px] h-10 w-1.5 bg-slate-900 dark:bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] rounded-full transition-all duration-1000 z-10"
                                            style={{ left: `calc(${(result.score / 24) * 100}% - 3px)` }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between px-1">
                                        {['Low', '', 'Mild', '', 'High', '', 'Very High'].map((l, i) => (
                                            <span key={i} className="text-[10px] text-muted-foreground font-medium">{l}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-sky-500" />
                                    Your stress response by area (Pie Chart)
                                </h3>
                                <div className="relative pt-4 flex justify-center aspect-square">
                                    <svg className="w-64 h-64 transform -rotate-90 drop-shadow-2xl">
                                        {questions.map((q, i) => {
                                            const score = responses[q.id] || 0;
                                            const angle = 360 / questions.length;
                                            const startAngle = i * angle;
                                            const endAngle = (i + 1) * angle;

                                            // SVG arc math
                                            const rad = 110;
                                            const x1 = 125 + rad * Math.cos(Math.PI * startAngle / 180);
                                            const y1 = 125 + rad * Math.sin(Math.PI * startAngle / 180);
                                            const x2 = 125 + rad * Math.cos(Math.PI * endAngle / 180);
                                            const y2 = 125 + rad * Math.sin(Math.PI * endAngle / 180);

                                            const colors = [
                                                "fill-rose-500",    // Q1
                                                "fill-violet-500",  // Q2
                                                "fill-amber-500",   // Q3
                                                "fill-emerald-500", // Q4
                                                "fill-sky-500",     // Q5
                                                "fill-fuchsia-500", // Q6
                                                "fill-orange-500",  // Q7
                                                "fill-indigo-500"   // Q8
                                            ];

                                            const colorClass = colors[i];

                                            return (
                                                <g key={q.id} className="group cursor-pointer">
                                                    <path
                                                        d={`M125,125 L${x1},${y1} A${rad},${rad} 0 0,1 ${x2},${y2} Z`}
                                                        className={cn(colorClass, "transition-all duration-300 hover:opacity-80 stroke-white dark:stroke-slate-900 stroke-[2]",
                                                            score === 0 ? "opacity-30" : "opacity-100")}
                                                    />
                                                    <title>{q.text}: {options.find(o => o.value === score)?.label}</title>
                                                </g>
                                            );
                                        })}
                                        <circle cx="125" cy="125" r="40" className="fill-white dark:fill-slate-900" />
                                    </svg>

                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                                        <div className="text-xl font-bold">Q1-Q8</div>
                                        <div className="text-[10px] text-muted-foreground uppercase">Analysis</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-4">
                                    {questions.map((q, i) => {
                                        const colors = [
                                            "bg-rose-500", "bg-violet-500", "bg-amber-500", "bg-emerald-500",
                                            "bg-sky-500", "bg-fuchsia-500", "bg-orange-500", "bg-indigo-500"
                                        ];
                                        return (
                                            <div key={q.id} className="flex items-center gap-2 text-[10px] text-muted-foreground">
                                                <div className={cn("w-2 h-2 rounded-full", colors[i], (responses[q.id] || 0) === 0 ? "opacity-30" : "opacity-100")} />
                                                <span className="truncate">Q{i + 1}: {q.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="bg-slate-50 dark:bg-slate-900/50 p-8 flex justify-center">
                        <Button variant="outline" size="lg" onClick={reset} className="gap-2 font-bold px-8 py-6 rounded-xl border-2 hover:bg-white dark:hover:bg-slate-800 transition-all">
                            <RotateCcw className="h-5 w-5" />
                            Take Assessment Again
                        </Button>
                    </CardFooter>
                </Card>
            )}

            <Card className="border-none shadow-xl overflow-hidden bg-white dark:bg-slate-900">
                <CardHeader className="bg-primary/5 dark:bg-primary/10 border-b border-primary/10 p-8">
                    <CardTitle className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                        <div className="h-1.5 w-8 bg-primary rounded-full" />
                        Over the last 7 days, how often have you felt...
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {questions.map((question, qIdx) => (
                            <div key={question.id} className="p-8 transition-all hover:bg-sky-50/30 dark:hover:bg-sky-900/10 group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                                    <div className="space-y-3 flex-1">
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-sm font-black border border-primary/20">
                                                {qIdx + 1}
                                            </span>
                                            <span className="text-xs font-black text-primary/60 uppercase tracking-widest">Question {qIdx + 1}</span>
                                        </div>
                                        <h3 className="text-2xl font-black text-black dark:text-white leading-tight group-hover:translate-x-1 transition-transform">
                                            {question.text}
                                        </h3>
                                    </div>
                                    <div className="flex flex-wrap gap-3 md:grid md:grid-cols-2 lg:grid-cols-4 md:w-[500px]">
                                        {options.map((option) => (
                                            <button
                                                key={option.value}
                                                onClick={() => handleOptionChange(question.id, option.value)}
                                                className={cn(
                                                    "flex-1 px-4 py-3 text-sm font-black rounded-xl border-2 transition-all duration-300",
                                                    responses[question.id] === option.value
                                                        ? "bg-primary border-primary text-primary-foreground shadow-[0_8px_20px_rgba(var(--primary),0.3)] scale-105"
                                                        : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/50 hover:bg-primary/5"
                                                )}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
                <CardFooter className="p-10 flex justify-center bg-slate-50 dark:bg-slate-900/50 border-t">
                    <Button
                        size="lg"
                        onClick={calculateStress}
                        disabled={!allAnswered}
                        className="px-16 py-8 text-xl font-black rounded-2xl shadow-[0_10px_30px_rgba(var(--primary),0.4)] hover:scale-105 active:scale-95 transition-all"
                    >
                        {allAnswered ? 'Show My Stress Analysis' : `Finish All ${questions.length} Questions`}
                    </Button>
                </CardFooter>
            </Card>

            <div className="text-center p-8 border border-dashed rounded-2xl bg-muted/20">
                <h3 className="font-bold mb-2">Why take this check?</h3>
                <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
                    Studying can be intense. This tool helps you pause and recognize how you're feeling.
                    Knowing your stress level is the first step toward managing it effectively and knowing when to ask for a break.
                </p>
            </div>
        </div>
    );
}
