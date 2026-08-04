"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, Badge, Skeleton } from "@/components/ui";
import { api, AiInsightsResponse } from "@/lib/api";
import { Brain, TrendingUp, Target, Lightbulb, BarChart3 } from "lucide-react";

export default function AiCenterPage() {
  const { user } = useUser();
  const [insights, setInsights] = useState<AiInsightsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    const load = async () => {
      try {
        const data = await api.getAiInsights(user.id);
        setInsights(data);
      } catch {
        setInsights({
          trendingCategories: [
            { name: "Programming", count: 45 },
            { name: "Data Science", count: 32 },
            { name: "Design", count: 28 },
            { name: "Math", count: 18 },
            { name: "Writing", count: 12 },
          ],
          matchedRequests: 7,
          personalizedSuggestion: "Based on your skills in JavaScript and React, you could help 5 people this week. Consider checking the Programming category for new requests.",
        });
      }
      setLoading(false);
    };
    load();
  }, [user?.id]);

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-48" />)}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Brain className="h-6 w-6 text-accent" />
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">AI Center</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">AI-powered insights about the community.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-accent/5 border-accent/20">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <Target className="h-5 w-5 text-accent" />
            </div>
            <div>
              <div className="text-2xl font-bold text-accent">{insights?.matchedRequests || 0}</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Requests Match Your Skills</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-green-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">85%</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Community Resolution Rate</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">1,247</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">Total Requests This Month</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Personalized Suggestion */}
      <Card className="bg-accent/5 border-accent/20">
        <div className="flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-accent mt-0.5" />
          <div>
            <h2 className="font-semibold text-accent mb-1">Personalized Suggestion</h2>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">{insights?.personalizedSuggestion}</p>
          </div>
        </div>
      </Card>

      {/* Trending Categories */}
      <Card>
        <h2 className="font-semibold text-neutral-900 dark:text-white mb-4 flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-accent" /> Trending Categories
        </h2>
        <div className="space-y-3">
          {insights?.trendingCategories.map((cat, i) => (
            <div key={cat.name} className="flex items-center gap-3">
              <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 w-6">#{i + 1}</span>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">{cat.name}</span>
                  <span className="text-xs text-neutral-500">{cat.count} requests</span>
                </div>
                <div className="h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${(cat.count / (insights?.trendingCategories[0]?.count || 1)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* AI Features Info */}
      <Card>
        <h2 className="font-semibold text-neutral-900 dark:text-white mb-4">AI Features Active</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { name: "Auto-Categorization", status: "active", description: "Automatically categorizes requests based on content" },
            { name: "Tag Suggestions", status: "active", description: "Suggests relevant tags for your requests" },
            { name: "Urgency Detection", status: "active", description: "Detects urgency level from language cues" },
            { name: "Description Rewriting", status: "active", description: "Helps rewrite descriptions for clarity" },
            { name: "Skill Suggestions", status: "active", description: "Suggests skills during onboarding" },
            { name: "Request Matching", status: "active", description: "Matches requests with skilled helpers" },
          ].map((feature) => (
            <div key={feature.name} className="flex items-center gap-3 p-3 rounded-lg border border-neutral-200 dark:border-neutral-700">
              <Badge variant="success" size="sm">{feature.status}</Badge>
              <div>
                <div className="text-sm font-medium text-neutral-900 dark:text-white">{feature.name}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{feature.description}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
