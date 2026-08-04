"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, Button, Badge, Skeleton, EmptyState } from "@/components/ui";
import { api, ApiRequest } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { Search, SlidersHorizontal, Compass, PlusCircle } from "lucide-react";

const CATEGORIES = ["All", "Programming", "Data Science", "Design", "Writing", "Math", "Language", "Career", "Other"];
const URGENCY_LEVELS = ["All", "Low", "Medium", "High"];

export default function ExplorePage() {
  const [requests, setRequests] = useState<ApiRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [urgency, setUrgency] = useState("All");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getRequests();
        setRequests(data);
      } catch {
        setRequests([
          { id: "1", userId: "u1", title: "Need help with React hooks", description: "I'm struggling with useEffect cleanup functions in my Next.js app. The component keeps re-rendering and I'm not sure how to properly clean up subscriptions.", category: "Programming", urgency: "high", tags: ["React", "Next.js", "Hooks"], status: "open", createdAt: new Date(Date.now() - 3600000).toISOString() },
          { id: "2", userId: "u2", title: "Python data analysis guidance", description: "Looking for help understanding pandas groupby operations. I have a dataset of student grades and need to aggregate by department.", category: "Data Science", urgency: "medium", tags: ["Python", "Pandas", "Data"], status: "open", createdAt: new Date(Date.now() - 7200000).toISOString() },
          { id: "3", userId: "u3", title: "UI/UX review for portfolio", description: "Can someone review my portfolio website design? I want feedback on layout, colors, and overall user experience.", category: "Design", urgency: "low", tags: ["UI/UX", "Portfolio", "Review"], status: "open", createdAt: new Date(Date.now() - 14400000).toISOString() },
          { id: "4", userId: "u4", title: "AWS deployment help ASAP", description: "I need to deploy my Next.js app to AWS before tomorrow's deadline. Need help with S3 + CloudFront setup.", category: "Programming", urgency: "high", tags: ["AWS", "DevOps", "Deployment"], status: "open", createdAt: new Date(Date.now() - 1800000).toISOString() },
          { id: "5", userId: "u5", title: "Math tutoring: Linear Algebra", description: "Struggling with eigenvalues and eigenvectors. Need someone to explain the concepts with practical examples.", category: "Math", urgency: "medium", tags: ["Math", "Linear Algebra", "Tutoring"], status: "open", createdAt: new Date(Date.now() - 28800000).toISOString() },
        ]);
      }
      setLoading(false);
    };
    load();
  }, []);

  const filtered = requests
    .filter((r) => r.status === "open")
    .filter((r) => search === "" || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase()))
    .filter((r) => category === "All" || r.category === category)
    .filter((r) => urgency === "All" || r.urgency === urgency.toLowerCase())
    .sort((a, b) => {
      if (sortBy === "urgent") {
        const order = { high: 0, medium: 1, low: 2 };
        return (order[a.urgency as keyof typeof order] || 0) - (order[b.urgency as keyof typeof order] || 0);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid lg:grid-cols-4 gap-6">
          <Skeleton className="h-96 lg:col-span-1" />
          <div className="lg:col-span-3 space-y-4">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Explore Requests</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">Find requests you can help with.</p>
        </div>
        <Link href="/requests/new">
          <Button className="gap-2"><PlusCircle className="h-4 w-4" /> New Request</Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <SlidersHorizontal className="h-4 w-4" />
              <h3 className="font-medium text-sm text-neutral-900 dark:text-white">Filters</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Search requests..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1 block">Category</label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                        category === c
                          ? "bg-accent text-white"
                          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1 block">Urgency</label>
                <div className="flex flex-wrap gap-1.5">
                  {URGENCY_LEVELS.map((u) => (
                    <button
                      key={u}
                      onClick={() => setUrgency(u)}
                      className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                        urgency === u
                          ? "bg-accent text-white"
                          : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mb-1 block">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                >
                  <option value="newest">Newest First</option>
                  <option value="urgent">Most Urgent</option>
                </select>
              </div>
            </div>
          </Card>
        </div>

        {/* Request Cards */}
        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <EmptyState
              icon={<Compass className="h-12 w-12" />}
              title="No requests found"
              description="Try adjusting your filters or check back later."
            />
          ) : (
            <div className="space-y-3">
              {filtered.map((req) => (
                <Link key={req.id} href={`/requests/${req.id}`}>
                  <Card hover className="mb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-neutral-900 dark:text-white truncate">{req.title}</h3>
                          <Badge variant={req.urgency === "high" ? "danger" : req.urgency === "medium" ? "warning" : "default"} size="sm">
                            {req.urgency}
                          </Badge>
                        </div>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">{req.description}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <Badge variant="accent" size="sm">{req.category}</Badge>
                          {req.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} size="sm">{tag}</Badge>
                          ))}
                          <span className="text-xs text-neutral-400 ml-auto">{formatRelativeTime(req.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
