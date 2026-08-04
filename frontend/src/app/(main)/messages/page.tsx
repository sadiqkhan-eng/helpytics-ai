"use client";

import { useState, useEffect, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { Avatar, Badge, Skeleton, EmptyState } from "@/components/ui";
import { api, ApiConversation, ApiMessage } from "@/lib/api";
import { formatRelativeTime } from "@/lib/utils";
import { Send, MessageSquare } from "lucide-react";

export default function MessagesPage() {
  const { user } = useUser();
  const [conversations, setConversations] = useState<ApiConversation[]>([]);
  const [activeConvo, setActiveConvo] = useState<ApiConversation | null>(null);
  const [messages, setMessages] = useState<ApiMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        const data = await api.getConversations(user.id);
        setConversations(data);
      } catch {
        setConversations([
          {
            requestId: "1",
            request: { id: "1", userId: "u1", title: "React hooks help", description: "", category: "Programming", urgency: "high", tags: [], status: "open", createdAt: new Date().toISOString() },
            otherUser: { id: "u2", clerkId: "c2", name: "Sara Ali", email: "sara@example.com", role: "can_help", skills: ["React"], interests: [], location: null, trustScore: 200, isAdmin: false, createdAt: new Date().toISOString() },
            lastMessage: { id: "m1", requestId: "1", senderId: "u2", receiverId: user.id, content: "I can help you with useEffect! Let's schedule a call.", isRead: false, createdAt: new Date(Date.now() - 600000).toISOString() },
            unreadCount: 1,
          },
          {
            requestId: "2",
            request: { id: "2", userId: "u1", title: "Python data analysis", description: "", category: "Data Science", urgency: "medium", tags: [], status: "open", createdAt: new Date().toISOString() },
            otherUser: { id: "u3", clerkId: "c3", name: "Usman Raza", email: "usman@example.com", role: "both", skills: ["Python"], interests: [], location: null, trustScore: 350, isAdmin: false, createdAt: new Date().toISOString() },
            lastMessage: { id: "m2", requestId: "2", senderId: user.id, receiverId: "u3", content: "Thanks for the pandas tips!", isRead: true, createdAt: new Date(Date.now() - 3600000).toISOString() },
            unreadCount: 0,
          },
        ]);
      }
      setLoading(false);
    };
    load();
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const [mockTimestamps] = useState(() => ({
    t1: new Date(Date.now() - 600000).toISOString(),
    t2: new Date(Date.now() - 300000).toISOString(),
  }));

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const selectConvo = async (convo: ApiConversation) => {
    setActiveConvo(convo);
    try {
      const msgs = await api.getMessages(convo.requestId);
      setMessages(msgs);
    } catch {
      setMessages([
        { id: "m1", requestId: convo.requestId, senderId: convo.otherUser?.id || "", receiverId: user?.id || "", content: "Hi! I saw your request. I can help with that.", isRead: true, createdAt: mockTimestamps.t1 },
        { id: "m2", requestId: convo.requestId, senderId: user?.id || "", receiverId: convo.otherUser?.id || "", content: "That would be great! When are you available?", isRead: true, createdAt: mockTimestamps.t2 },
      ]);
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !activeConvo || !user) return;
    setSending(true);
    const msg = {
      id: `temp-${Date.now()}`,
      requestId: activeConvo.requestId,
      senderId: user.id,
      receiverId: activeConvo.otherUser?.id || "",
      content: newMessage,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
    setNewMessage("");
    try {
      await api.sendMessage({
        requestId: activeConvo.requestId,
        senderId: user.id,
        receiverId: activeConvo.otherUser?.id || "",
        content: msg.content,
      });
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
    }
    setSending(false);
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)]">
        <Skeleton className="w-80 border-r" />
        <Skeleton className="flex-1" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Conversation List */}
      <div className="w-80 border-r border-neutral-200 dark:border-neutral-800 overflow-y-auto">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
          <h1 className="font-semibold text-neutral-900 dark:text-white">Messages</h1>
        </div>
        {conversations.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="h-8 w-8" />}
            title="No conversations"
            description="Start a conversation by offering help on a request."
          />
        ) : (
          conversations.map((convo) => (
            <button
              key={convo.requestId}
              onClick={() => selectConvo(convo)}
              className={`w-full text-left p-4 border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors ${
                activeConvo?.requestId === convo.requestId ? "bg-accent/5" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <Avatar name={convo.otherUser?.name || "?"} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                      {convo.otherUser?.name || "User"}
                    </span>
                    {convo.lastMessage && (
                      <span className="text-xs text-neutral-400">{formatRelativeTime(convo.lastMessage.createdAt)}</span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">{convo.request?.title}</p>
                  {convo.lastMessage && (
                    <p className="text-xs text-neutral-400 truncate mt-0.5">{convo.lastMessage.content}</p>
                  )}
                </div>
                {convo.unreadCount > 0 && (
                  <Badge variant="accent" size="sm">{convo.unreadCount}</Badge>
                )}
              </div>
            </button>
          ))
        )}
      </div>

      {/* Active Thread */}
      <div className="flex-1 flex flex-col">
        {activeConvo ? (
          <>
            <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
              <Avatar name={activeConvo.otherUser?.name || "?"} size="sm" />
              <div>
                <span className="text-sm font-medium text-neutral-900 dark:text-white">{activeConvo.otherUser?.name}</span>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">Re: {activeConvo.request?.title}</p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.senderId === user?.id ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl text-sm ${
                    msg.senderId === user?.id
                      ? "bg-accent text-white rounded-br-sm"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white rounded-bl-sm"
                  }`}>
                    {msg.content}
                    <div className={`text-xs mt-1 ${msg.senderId === user?.id ? "text-white/70" : "text-neutral-400"}`}>
                      {formatRelativeTime(msg.createdAt)}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEnd} />
            </div>
            <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                  className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <button
                  onClick={handleSend}
                  disabled={!newMessage.trim() || sending}
                  className="p-2 rounded-lg bg-accent text-white hover:bg-accent-dark disabled:opacity-50 transition-colors"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              icon={<MessageSquare className="h-12 w-12" />}
              title="Select a conversation"
              description="Choose a conversation from the list to start messaging."
            />
          </div>
        )}
      </div>
    </div>
  );
}
