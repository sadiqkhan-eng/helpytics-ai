"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Card, Badge, Button, Skeleton } from "@/components/ui";
import { api, ApiRequest, ApiUser } from "@/lib/api";
import { Shield, Users, HelpCircle, CheckCircle, Trash2, Flag, BarChart3 } from "lucide-react";

export default function AdminPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [requests, setRequests] = useState<ApiRequest[]>([]);
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"requests" | "users" | "analytics">("requests");

  useEffect(() => {
    if (!isLoaded) return;
    if (!user) {
      router.push("/sign-in");
      return;
    }
    const load = async () => {
      try {
        const [reqs, usersData] = await Promise.all([
          api.getRequests().catch(() => []),
          api.getUsers().catch(() => []),
        ]);
        setRequests(reqs);
        setUsers(usersData);
      } catch {
        setRequests([
          { id: "1", userId: "u1", title: "React hooks help", description: "", category: "Programming", urgency: "high", tags: [], status: "open", createdAt: new Date().toISOString() },
          { id: "2", userId: "u2", title: "Python data analysis", description: "", category: "Data Science", urgency: "medium", tags: [], status: "solved", createdAt: new Date(Date.now() - 86400000).toISOString() },
        ]);
        setUsers([
          { id: "u1", clerkId: "c1", name: "Ahmad Khan", email: "ahmad@example.com", role: "can_help", skills: [], interests: [], location: null, trustScore: 450, isAdmin: false, createdAt: new Date().toISOString() },
          { id: "u2", clerkId: "c2", name: "Sara Ali", email: "sara@example.com", role: "both", skills: [], interests: [], location: null, trustScore: 380, isAdmin: true, createdAt: new Date().toISOString() },
        ]);
      }
      setLoading(false);
    };
    load();
  }, [isLoaded, user, router]);

  const stats = [
    { label: "Total Users", value: users.length, icon: <Users className="h-5 w-5" />, color: "text-blue-500" },
    { label: "Total Requests", value: requests.length, icon: <HelpCircle className="h-5 w-5" />, color: "text-accent" },
    { label: "Open Requests", value: requests.filter((r) => r.status === "open").length, icon: <Flag className="h-5 w-5" />, color: "text-amber-500" },
    { label: "Solved", value: requests.filter((r) => r.status === "solved").length, icon: <CheckCircle className="h-5 w-5" />, color: "text-green-500" },
  ];

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-24" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Shield className="h-6 w-6 text-accent" />
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Admin Panel</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">Manage your community.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-3">
              <div className={stat.color}>{stat.icon}</div>
              <div>
                <div className="text-2xl font-bold text-neutral-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{stat.label}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["requests", "users", "analytics"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              tab === t ? "bg-accent text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === "requests" && (
        <Card>
          <h2 className="font-semibold text-neutral-900 dark:text-white mb-3">All Requests</h2>
          <div className="space-y-2">
            {requests.map((req) => (
              <div key={req.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">{req.title}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="accent" size="sm">{req.category}</Badge>
                    <Badge variant={req.urgency === "high" ? "danger" : "default"} size="sm">{req.urgency}</Badge>
                    <Badge variant={req.status === "open" ? "default" : "success"} size="sm">{req.status}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm"><Flag className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="sm"><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "users" && (
        <Card>
          <h2 className="font-semibold text-neutral-900 dark:text-white mb-3">All Users</h2>
          <div className="space-y-2">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">{u.name}</span>
                  <div className="text-xs text-neutral-500">{u.email} · {u.role} · Trust: {u.trustScore}</div>
                </div>
                <div className="flex items-center gap-2">
                  {u.isAdmin && <Badge variant="accent" size="sm">Admin</Badge>}
                  <Button variant="ghost" size="sm"><Trash2 className="h-4 w-4 text-red-500" /></Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === "analytics" && (
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <h2 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-accent" /> Resolution Rate
            </h2>
            <div className="text-3xl font-bold text-accent">
              {requests.length > 0 ? Math.round((requests.filter((r) => r.status === "solved").length / requests.length) * 100) : 0}%
            </div>
            <div className="h-3 rounded-full bg-neutral-100 dark:bg-neutral-800 mt-3 overflow-hidden">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${requests.length > 0 ? (requests.filter((r) => r.status === "solved").length / requests.length) * 100 : 0}%` }}
              />
            </div>
          </Card>
          <Card>
            <h2 className="font-semibold text-neutral-900 dark:text-white mb-3">Category Distribution</h2>
            <div className="space-y-2">
              {Object.entries(requests.reduce((acc, r) => { acc[r.category] = (acc[r.category] || 0) + 1; return acc; }, {} as Record<string, number>))
                .sort((a, b) => b[1] - a[1])
                .map(([cat, count]) => (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">{cat}</span>
                    <span className="text-sm font-medium text-accent">{count}</span>
                  </div>
                ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
