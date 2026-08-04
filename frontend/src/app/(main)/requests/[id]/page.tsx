"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Card, Button, Badge, Avatar, Skeleton } from "@/components/ui";
import { api, ApiRequest, ApiHelperResponse, ApiUser } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { Brain, CheckCircle, MessageSquare, ArrowLeft, Loader2 } from "lucide-react";

export default function RequestDetailPage() {
  const { user } = useUser();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [request, setRequest] = useState<ApiRequest | null>(null);
  const [helpers, setHelpers] = useState<ApiHelperResponse[]>([]);
  const [profile, setProfile] = useState<ApiUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [offering, setOffering] = useState(false);
  const [solving, setSolving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const [reqData, helpersData] = await Promise.all([
          api.getRequest(id).catch(() => null),
          api.getHelperResponses(id).catch(() => []),
        ]);
        setRequest(reqData);
        setHelpers(helpersData);
        if (user) {
          const p = await api.getUser(user.id).catch(() => null);
          setProfile(p);
        }
      } catch {
        setRequest({
          id, userId: "u1", title: "Need help with React hooks",
          description: "I'm struggling with useEffect cleanup functions in my Next.js app. The component keeps re-rendering and I'm not sure how to properly clean up subscriptions.\n\nI've tried returning a cleanup function but it doesn't seem to work correctly with my API calls.",
          category: "Programming", urgency: "high", tags: ["React", "Next.js", "Hooks"], status: "open",
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          user: { id: "u1", clerkId: "c1", name: "Ahmad Khan", email: "ahmad@example.com", role: "need_help", skills: ["JavaScript"], interests: ["Web Dev"], location: "Islamabad", trustScore: 120, isAdmin: false, createdAt: new Date().toISOString() },
        });
      }
      setLoading(false);
    };
    load();
  }, [id, user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleOfferHelp = async () => {
    if (!user || !request) return;
    setOffering(true);
    try {
      await api.offerHelp(request.id, user.id);
      setHelpers([...helpers, {
        id: "new", requestId: request.id, helperId: user.id, status: "offered",
        helper: profile || undefined, createdAt: new Date().toISOString(),
      }]);
    } catch {}
    setOffering(false);
  };

  const handleMarkSolved = async () => {
    if (!request) return;
    setSolving(true);
    try {
      await api.updateRequest(request.id, { status: "solved" });
      setRequest({ ...request, status: "solved" });
    } catch {}
    setSolving(false);
  };

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!request) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto text-center py-20">
        <p className="text-neutral-500">Request not found.</p>
        <Link href="/explore"><Button className="mt-4">Browse Requests</Button></Link>
      </div>
    );
  }

  const isOwner = user?.id === request.userId;
  const hasOffered = helpers.some((h) => h.helperId === user?.id);

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <button onClick={() => router.back()} className="flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      {/* AI Summary */}
      <div className="flex items-center gap-2 p-3 rounded-lg bg-accent/5 border border-accent/20">
        <Brain className="h-4 w-4 text-accent flex-shrink-0" />
        <p className="text-sm text-accent">
          AI Summary: {request.category} request about {request.title.toLowerCase()} — urgency {request.urgency}
        </p>
      </div>

      <Card>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold text-neutral-900 dark:text-white">{request.title}</h1>
              <Badge variant={request.status === "open" ? "accent" : "success"}>{request.status}</Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
              <Badge variant={request.urgency === "high" ? "danger" : request.urgency === "medium" ? "warning" : "default"}>
                {request.urgency}
              </Badge>
              <span>·</span>
              <span>{request.category}</span>
              <span>·</span>
              <span>{formatRelativeTime(request.createdAt)}</span>
            </div>
          </div>
        </div>

        <div className="prose prose-sm dark:prose-invert max-w-none mb-4">
          <p className="whitespace-pre-wrap text-neutral-700 dark:text-neutral-300">{request.description}</p>
        </div>

        {request.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {request.tags.map((tag) => (
              <Badge key={tag} size="sm">{tag}</Badge>
            ))}
          </div>
        )}

        {request.user && (
          <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <Avatar name={request.user.name} size="sm" />
            <div>
              <Link href={`/profile/${request.user.clerkId}`} className="text-sm font-medium text-neutral-900 dark:text-white hover:underline">
                {request.user.name}
              </Link>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Trust Score: {request.user.trustScore}
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Actions */}
      {request.status === "open" && user && (
        <div className="flex gap-3">
          {!isOwner && !hasOffered && (
            <Button onClick={handleOfferHelp} disabled={offering} className="gap-2">
              {offering ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageSquare className="h-4 w-4" />}
              I Can Help
            </Button>
          )}
          {isOwner && (
            <Button variant="secondary" onClick={handleMarkSolved} disabled={solving} className="gap-2">
              {solving ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
              Mark as Solved
            </Button>
          )}
          {hasOffered && (
            <Badge variant="success" size="md">You offered to help</Badge>
          )}
        </div>
      )}

      {/* Helpers */}
      <Card>
        <h2 className="font-semibold text-neutral-900 dark:text-white mb-3">
          Helpers ({helpers.length})
        </h2>
        {helpers.length === 0 ? (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">No helpers yet. Be the first to offer help!</p>
        ) : (
          <div className="space-y-3">
            {helpers.map((h) => (
              <div key={h.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800">
                <Avatar name={h.helper?.name || "Helper"} size="sm" />
                <div className="flex-1">
                  <Link href={`/profile/${h.helper?.clerkId || h.helperId}`} className="text-sm font-medium text-neutral-900 dark:text-white hover:underline">
                    {h.helper?.name || "Helper"}
                  </Link>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    {h.helper?.trustScore || 0} trust points
                  </div>
                </div>
                <Badge variant={h.status === "accepted" ? "success" : "default"} size="sm">{h.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
