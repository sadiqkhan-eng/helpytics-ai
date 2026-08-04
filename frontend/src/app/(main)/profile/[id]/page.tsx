"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useParams } from "next/navigation";
import { Card, Badge, Avatar, Skeleton } from "@/components/ui";
import { api, ApiUser, ApiRequest } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { MapPin, Calendar, Star, CheckCircle, HelpCircle, Award } from "lucide-react";

export default function ProfilePage() {
  const { user } = useUser();
  const params = useParams();
  const id = params.id as string;
  const [profile, setProfile] = useState<ApiUser | null>(null);
  const [requests, setRequests] = useState<ApiRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const userData = id === "me" && user
          ? await api.getUser(user.id).catch(() => null)
          : await api.getUser(id).catch(() => null);
        setProfile(userData);
        if (userData) {
          const reqs = await api.getRequests(`userId=${userData.id}`).catch(() => []);
          setRequests(reqs);
        }
      } catch {
        setProfile({
          id: "demo", clerkId: id, name: user?.fullName || "User",
          email: user?.emailAddresses[0]?.emailAddress || "", role: "both",
          skills: ["JavaScript", "React", "Python", "Node.js"],
          interests: ["Machine Learning", "Web Development", "DevOps"],
          location: "Islamabad, Pakistan", trustScore: 250, isAdmin: false,
          createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
        });
        setRequests([
          { id: "1", userId: "demo", title: "React hooks help", description: "", category: "Programming", urgency: "high", tags: ["React"], status: "solved", createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
          { id: "2", userId: "demo", title: "Python data analysis", description: "", category: "Data Science", urgency: "medium", tags: ["Python"], status: "open", createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
        ]);
      }
      setLoading(false);
    };
    load();
  }, [id, user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-48" />
        <Skeleton className="h-32" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto text-center py-20">
        <p className="text-neutral-500">User not found.</p>
      </div>
    );
  }

  const trustPercentage = Math.min((profile.trustScore / 500) * 100, 100);
  const trustTier = profile.trustScore >= 400 ? "Gold" : profile.trustScore >= 200 ? "Silver" : "Bronze";
  const trustColor = profile.trustScore >= 400 ? "text-yellow-500" : profile.trustScore >= 200 ? "text-neutral-400" : "text-amber-600";

  const badges = [
    { name: "First Request", icon: "🎯", earned: true },
    { name: "First Helper", icon: "🤝", earned: true },
    { name: "5 Requests Solved", icon: "⭐", earned: profile.trustScore >= 100 },
    { name: "10 Requests Solved", icon: "🏆", earned: profile.trustScore >= 200 },
    { name: "Community Star", icon: "🌟", earned: profile.trustScore >= 400 },
    { name: "Trusted Helper", icon: "🛡️", earned: profile.trustScore >= 300 },
  ];

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card>
        <div className="flex items-start gap-4">
          <Avatar name={profile.name} size="lg" />
          <div className="flex-1">
            <h1 className="text-xl font-bold text-neutral-900 dark:text-white">{profile.name}</h1>
            <div className="flex items-center gap-3 mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              <Badge variant="accent" size="sm">{profile.role.replace("_", " ")}</Badge>
              {profile.location && (
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{profile.location}</span>
              )}
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Joined {formatDate(profile.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Trust Score */}
        <div className="mt-6 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Trust Score</span>
            <span className={`text-lg font-bold ${trustColor}`}>{profile.trustScore} pts — {trustTier}</span>
          </div>
          <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${trustPercentage}%` }} />
          </div>
          <div className="flex justify-between mt-1 text-xs text-neutral-400">
            <span>0</span><span>500</span>
          </div>
        </div>
      </Card>

      {/* Skills & Interests */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <h2 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
            <Star className="h-4 w-4 text-accent" /> Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.length > 0 ? profile.skills.map((s) => (
              <Badge key={s} variant="accent" size="sm">{s}</Badge>
            )) : <p className="text-sm text-neutral-500">No skills added yet</p>}
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-accent" /> Interests
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.interests.length > 0 ? profile.interests.map((i) => (
              <Badge key={i} size="sm">{i}</Badge>
            )) : <p className="text-sm text-neutral-500">No interests added yet</p>}
          </div>
        </Card>
      </div>

      {/* Badges */}
      <Card>
        <h2 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
          <Award className="h-4 w-4 text-accent" /> Badges
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {badges.map((b) => (
            <div
              key={b.name}
              className={`text-center p-3 rounded-xl border ${
                b.earned
                  ? "border-accent/30 bg-accent/5"
                  : "border-neutral-200 dark:border-neutral-700 opacity-40"
              }`}
            >
              <div className="text-2xl mb-1">{b.icon}</div>
              <div className="text-xs font-medium text-neutral-700 dark:text-neutral-300">{b.name}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Request History */}
      <Card>
        <h2 className="font-semibold text-neutral-900 dark:text-white mb-3 flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-accent" /> Request History
        </h2>
        {requests.length === 0 ? (
          <p className="text-sm text-neutral-500">No requests yet.</p>
        ) : (
          <div className="space-y-2">
            {requests.map((req) => (
              <div key={req.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <div>
                  <span className="text-sm font-medium text-neutral-900 dark:text-white">{req.title}</span>
                  <span className="text-xs text-neutral-400 ml-2">{req.category}</span>
                </div>
                <Badge variant={req.status === "solved" ? "success" : "accent"} size="sm">{req.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
