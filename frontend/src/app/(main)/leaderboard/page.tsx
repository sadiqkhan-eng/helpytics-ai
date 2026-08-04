"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, Avatar, Badge, Skeleton } from "@/components/ui";
import { api, ApiLeaderboardEntry } from "@/lib/api";
import { Trophy, Medal, Crown } from "lucide-react";
import Link from "next/link";

export default function LeaderboardPage() {
  useUser();
  const [entries, setEntries] = useState<ApiLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getLeaderboard();
        setEntries(data);
      } catch {
        setEntries([
          { user: { id: "u1", clerkId: "c1", name: "Ahmad Khan", email: "", role: "can_help", skills: ["React", "Node.js"], interests: [], location: "Islamabad", trustScore: 450, isAdmin: false, createdAt: "" }, requestsSolved: 23, requestsHelped: 35, rank: 1 },
          { user: { id: "u2", clerkId: "c2", name: "Sara Ali", email: "", role: "both", skills: ["Python", "ML"], interests: [], location: "Lahore", trustScore: 380, isAdmin: false, createdAt: "" }, requestsSolved: 18, requestsHelped: 28, rank: 2 },
          { user: { id: "u3", clerkId: "c3", name: "Usman Raza", email: "", role: "can_help", skills: ["Design", "UI/UX"], interests: [], location: "Karachi", trustScore: 320, isAdmin: false, createdAt: "" }, requestsSolved: 15, requestsHelped: 22, rank: 3 },
          { user: { id: "u4", clerkId: "c4", name: "Fatima Noor", email: "", role: "both", skills: ["Writing", "Math"], interests: [], location: "Peshawar", trustScore: 280, isAdmin: false, createdAt: "" }, requestsSolved: 12, requestsHelped: 19, rank: 4 },
          { user: { id: "u5", clerkId: "c5", name: "Hassan Mirza", email: "", role: "can_help", skills: ["AWS", "DevOps"], interests: [], location: "Islamabad", trustScore: 240, isAdmin: false, createdAt: "" }, requestsSolved: 10, requestsHelped: 16, rank: 5 },
          { user: { id: "u6", clerkId: "c6", name: "Ayesha Siddiqui", email: "", role: "need_help", skills: ["JavaScript"], interests: [], location: "Lahore", trustScore: 190, isAdmin: false, createdAt: "" }, requestsSolved: 8, requestsHelped: 12, rank: 6 },
          { user: { id: "u7", clerkId: "c7", name: "Bilal Ahmad", email: "", role: "both", skills: ["Python", "Data"], interests: [], location: "Karachi", trustScore: 150, isAdmin: false, createdAt: "" }, requestsSolved: 6, requestsHelped: 10, rank: 7 },
          { user: { id: "u8", clerkId: "c8", name: "Zainab Hussain", email: "", role: "can_help", skills: ["React", "TypeScript"], interests: [], location: "Multan", trustScore: 120, isAdmin: false, createdAt: "" }, requestsSolved: 5, requestsHelped: 8, rank: 8 },
        ]);
      }
      setLoading(false);
    };
    load();
  }, []);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-neutral-400" />;
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
    return <span className="text-sm font-medium text-neutral-500 w-5 text-center">{rank}</span>;
  };

  const getBadges = (entry: ApiLeaderboardEntry) => {
    const badges = [];
    if (entry.requestsSolved >= 10) {
      badges.push({ label: "10+ Solved", variant: "accent" as const });
    } else if (entry.requestsSolved >= 5) {
      badges.push({ label: "5+ Solved", variant: "success" as const });
    }
    if (entry.requestsHelped >= 20) badges.push({ label: "Active Helper", variant: "warning" as const });
    if (entry.rank <= 3) badges.push({ label: "Top 3", variant: "accent" as const });
    return badges;
  };

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="h-6 w-6 text-accent" />
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Leaderboard</h1>
          <p className="text-neutral-500 dark:text-neutral-400 mt-1">Top helpers in the community.</p>
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-3 gap-4">
        {[1, 0, 2].map((idx) => {
          const entry = entries[idx];
          if (!entry) return <div key={idx} />;
          return (
            <Card key={idx} className={`text-center ${idx === 0 ? "ring-2 ring-accent" : ""}`}>
              <div className="flex justify-center mb-2">{getRankIcon(entry.rank)}</div>
              <Avatar name={entry.user.name} size="lg" className="mx-auto" />
              <h3 className="font-semibold text-sm text-neutral-900 dark:text-white mt-2 truncate">{entry.user.name}</h3>
              <div className="text-2xl font-bold text-accent mt-1">{entry.user.trustScore}</div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">trust points</div>
              <div className="text-xs text-neutral-400 mt-1">{entry.requestsSolved} solved</div>
            </Card>
          );
        })}
      </div>

      {/* Full list */}
      <Card>
        <div className="space-y-1">
          {entries.map((entry) => (
            <Link
              key={entry.user.id}
              href={`/profile/${entry.user.clerkId}`}
              className="flex items-center gap-4 p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              <div className="w-8 flex justify-center">{getRankIcon(entry.rank)}</div>
              <Avatar name={entry.user.name} size="sm" />
              <div className="flex-1 min-w-0">
                <span className="text-sm font-medium text-neutral-900 dark:text-white">{entry.user.name}</span>
                <div className="flex items-center gap-2 mt-0.5">
                  {getBadges(entry).map((b) => (
                    <Badge key={b.label} variant={b.variant} size="sm">{b.label}</Badge>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-accent">{entry.user.trustScore}</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{entry.requestsSolved} solved</div>
              </div>
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
