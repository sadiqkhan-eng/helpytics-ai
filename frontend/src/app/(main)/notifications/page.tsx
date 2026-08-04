"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, Button, EmptyState, Skeleton } from "@/components/ui";
import { api, ApiNotification } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { Bell, Check } from "lucide-react";

export default function NotificationsPage() {
  const { user } = useUser();
  const [notifications, setNotifications] = useState<ApiNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    if (!user?.id) return;
    const load = async () => {
      try {
        const data = await api.getNotifications(user.id);
        setNotifications(data);
      } catch {
        setNotifications([
          { id: "1", userId: user?.id || "", type: "match", content: "3 new requests match your skills in JavaScript", isRead: false, createdAt: new Date(Date.now() - 1800000).toISOString() },
          { id: "2", userId: user?.id || "", type: "help_offer", content: "Sara Ali offered to help with your React hooks request", isRead: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
          { id: "3", userId: user?.id || "", type: "status_change", content: "Your Python data analysis request was marked as solved", isRead: true, createdAt: new Date(Date.now() - 86400000).toISOString() },
          { id: "4", userId: user?.id || "", type: "message", content: "New message from Usman Raza on 'AWS deployment help'", isRead: true, createdAt: new Date(Date.now() - 172800000).toISOString() },
        ]);
      }
      setLoading(false);
    };
    load();
  }, [user?.id]);

  const markAsRead = async (id: string) => {
    setNotifications(notifications.map((n) => n.id === id ? { ...n, isRead: true } : n));
    try { await api.markNotificationRead(id); } catch {}
  };

  const markAllAsRead = async () => {
    const unread = notifications.filter((n) => !n.isRead);
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
    await Promise.allSettled(
      unread.map((n) => api.markNotificationRead(n.id).catch(() => {}))
    );
  };

  const filtered = filter === "unread" ? notifications.filter((n) => !n.isRead) : notifications;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "match": return "🎯";
      case "help_offer": return "🤝";
      case "status_change": return "✅";
      case "message": return "💬";
      default: return "🔔";
    }
  };

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell className="h-6 w-6 text-accent" />
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Notifications</h1>
            <p className="text-neutral-500 dark:text-neutral-400 mt-1">{unreadCount} unread</p>
          </div>
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="sm" onClick={markAllAsRead}>
            <Check className="h-4 w-4 mr-1" /> Mark all read
          </Button>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            filter === "all" ? "bg-accent text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            filter === "unread" ? "bg-accent text-white" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-12 w-12" />}
          title="No notifications"
          description={filter === "unread" ? "You're all caught up!" : "No notifications yet."}
        />
      ) : (
        <div className="space-y-2">
          {filtered.map((notif) => (
            <Card
              key={notif.id}
              className={`flex items-start gap-3 cursor-pointer transition-colors ${
                !notif.isRead ? "bg-accent/5 border-accent/20" : ""
              }`}
              onClick={() => markAsRead(notif.id)}
            >
              <span className="text-xl flex-shrink-0">{getTypeIcon(notif.type)}</span>
              <div className="flex-1">
                <p className="text-sm text-neutral-700 dark:text-neutral-300">{notif.content}</p>
                <span className="text-xs text-neutral-400 mt-1 block">{formatRelativeTime(notif.createdAt)}</span>
              </div>
              {!notif.isRead && (
                <div className="h-2 w-2 rounded-full bg-accent flex-shrink-0 mt-2" />
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
