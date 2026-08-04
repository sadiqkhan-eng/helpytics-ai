"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { Card, Button, Badge, Skeleton, EmptyState } from "@/components/ui";
import { api, ApiUser, ApiRequest } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { useState, useEffect } from "react";
import { PlusCircle, Compass, MessageSquare, HelpCircle, CheckCircle, Brain, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const { user } = useUser();
  const [profile, setProfile] = useState<ApiUser | null>(null);
  const [recentRequests, setRecentRequests] = useState<ApiRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    const load = async () => {
      try {
        const [profileData, requestsData] = await Promise.all([
          api.getUser(user.id).catch(() => null),
          api.getRequests("limit=5").catch(() => []),
        ]);
        setProfile(profileData);
        setRecentRequests(requestsData);
      } catch {
        // Demo mode with mock data
        setProfile({
          id: "demo",
          clerkId: user.id,
          name: user.fullName || "User",
          email: user.emailAddresses[0]?.emailAddress || "",
          role: "both",
          skills: ["JavaScript", "React", "Python"],
          interests: ["Machine Learning", "Web Dev"],
          location: "Islamabad",
          trustScore: 150,
          isAdmin: false,
          createdAt: new Date().toISOString(),
        });
        setRecentRequests([
          { id: "1", userId: "u1", title: "Need help with React hooks", description: "I'm struggling with useEffect cleanup functions in my Next.js app.", category: "Programming", urgency: "high", tags: ["React", "Next.js"], status: "open", createdAt: new Date(Date.now() - 3600000).toISOString() },
          { id: "2", userId: "u2", title: "Python data analysis guidance", description: "Looking for help understanding pandas groupby operations.", category: "Data Science", urgency: "medium", tags: ["Python", "Pandas"], status: "open", createdAt: new Date(Date.now() - 7200000).toISOString() },
          { id: "3", userId: "u3", title: "UI/UX review for portfolio", description: "Can someone review my portfolio website design?", category: "Design", urgency: "low", tags: ["UI/UX", "Portfolio"], status: "open", createdAt: new Date(Date.now() - 14400000).toISOString() },
        ]);
      }
      setLoading(false);
    };
    load();
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const stats = [
    { label: "Requests Posted", value: "3", icon: <HelpCircle className="h-5 w-5" />, color: "text-blue-500" },
    { label: "Requests Helped", value: "7", icon: <CheckCircle className="h-5 w-5" />, color: "text-green-500" },
    { label: "Trust Score", value: String(profile?.trustScore || 0), icon: <Brain className="h-5 w-5" />, color: "text-accent" },
    { label: "Active Chats", value: "2", icon: <MessageSquare className="h-5 w-5" />, color: "text-amber-500" },
  ];

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-28" />)}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Welcome back, {profile?.name || user?.firstName || "there"}
          </h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">
            Here&apos;s what&apos;s happening with your community.
          </p>
        </div>
        <Link href="/requests/new">
          <Button className="gap-2">
            <PlusCircle className="h-4 w-4" /> New Request
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-3">
              <div className={`${stat.color}`}>{stat.icon}</div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{stat.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Requests */}
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-neutral-900 dark:text-white">Recent Requests</h2>
              <Link href="/explore" className="text-sm text-accent hover:underline flex items-center gap-1">
                View All <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            {recentRequests.length === 0 ? (
              <EmptyState
                icon={<HelpCircle className="h-12 w-12" />}
                title="No requests yet"
                description="Be the first to post a help request in your community."
                action={<Link href="/requests/new"><Button size="sm">Create Request</Button></Link>}
              />
            ) : (
              <div className="space-y-3">
                {recentRequests.map((req) => (
                  <Link
                    key={req.id}
                    href={`/requests/${req.id}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-neutral-900 dark:text-white truncate">{req.title}</span>
                        <Badge variant={req.urgency === "high" ? "danger" : req.urgency === "medium" ? "warning" : "default"}>
                          {req.urgency}
                        </Badge>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        {req.category} · {formatRelativeTime(req.createdAt)}
                      </div>
                    </div>
                    <Badge variant={req.status === "open" ? "accent" : "success"}>{req.status}</Badge>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Quick Actions + AI Insights */}
        <div className="space-y-4">
          <Card>
            <h2 className="font-semibold text-neutral-900 dark:text-white mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link href="/requests/new">
                <Button variant="secondary" className="w-full justify-start gap-2">
                  <PlusCircle className="h-4 w-4" /> Create Request
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="secondary" className="w-full justify-start gap-2">
                  <Compass className="h-4 w-4" /> Browse Requests
                </Button>
              </Link>
              <Link href="/messages">
                <Button variant="secondary" className="w-full justify-start gap-2">
                  <MessageSquare className="h-4 w-4" /> Messages
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="bg-accent/5 border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-4 w-4 text-accent" />
              <h2 className="font-semibold text-accent text-sm">AI Insights</h2>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              3 requests match your skills in <strong>JavaScript</strong> and <strong>React</strong>.
              Check them out in the Explore feed.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
