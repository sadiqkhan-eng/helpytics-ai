"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Card, Button } from "@/components/ui";
import { api } from "@/lib/api";
import { Brain, X, Plus, Loader2, Sparkles, Tag } from "lucide-react";

const CATEGORIES = ["Programming", "Data Science", "Design", "Writing", "Math", "Language", "Career", "Other"];

export default function CreateRequestPage() {
  const { user } = useUser();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [urgency, setUrgency] = useState("medium");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  const addTag = (tag: string) => {
    if (tag.trim() && !tags.includes(tag.trim())) {
      setTags([...tags, tag.trim()]);
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleAutoCategorize = async () => {
    if (!title || !description) return;
    setAiLoading(true);
    try {
      const [catRes, tagRes, urgRes] = await Promise.all([
        api.categorize(title, description),
        api.suggestTags(description),
        api.detectUrgency(title, description),
      ]);
      if (catRes.category && !category) setCategory(catRes.category);
      if (urgRes.urgency) setUrgency(urgRes.urgency);
      if (tagRes.tags) {
        const newTags = tagRes.tags.filter((t) => !tags.includes(t));
        setTags([...tags, ...newTags]);
      }
    } catch {
      // AI unavailable — apply keyword-based fallback
      const text = `${title} ${description}`.toLowerCase();
      if (!category) {
        if (text.includes("react") || text.includes("javascript") || text.includes("code")) setCategory("Programming");
        else if (text.includes("data") || text.includes("python") || text.includes("analysis")) setCategory("Data Science");
        else if (text.includes("design") || text.includes("ui") || text.includes("ux")) setCategory("Design");
        else if (text.includes("math") || text.includes("equation")) setCategory("Math");
      }
      const urgencyWords = ["urgent", "asap", "deadline", "today", "tomorrow", "exam"];
      if (urgencyWords.some((w) => text.includes(w))) setUrgency("high");
    }
    setAiLoading(false);
  };

  const handleRewrite = async () => {
    if (!title || !description) return;
    setAiLoading(true);
    try {
      const res = await api.rewrite(title, description);
      if (res.rewritten) {
        setAiSuggestion(res.rewritten);
      }
    } catch {
      // Fallback: simple template rewrite
      setAiSuggestion(`**Problem:** ${title}\n\n**Context:** ${description}\n\n**What I need:** I'm looking for guidance or assistance with the above. Any help is appreciated!`);
    }
    setAiLoading(false);
  };

  const handleSubmit = async () => {
    if (!user || !title || !description || !category) return;
    setLoading(true);
    try {
      const newReq = await api.createRequest({
        userId: user.id,
        title,
        description,
        category,
        urgency,
        tags,
      });
      router.push(`/requests/${newReq.id}`);
    } catch {
      router.push("/dashboard");
    }
  };

  return (
    <div className="p-6 lg:p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Create Help Request</h1>
        <p className="text-neutral-500 dark:text-neutral-400 mt-1">Describe what you need help with.</p>
      </div>

      <Card className="space-y-4">
        <div>
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Title</label>
          <input
            type="text"
            placeholder="What do you need help with?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Description</label>
          <textarea
            placeholder="Describe your problem in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none"
          />
        </div>

        {/* AI Tools */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleAutoCategorize}
            disabled={!title || !description || aiLoading}
            className="gap-1.5"
          >
            {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            Auto-fill with AI
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRewrite}
            disabled={!title || !description || aiLoading}
            className="gap-1.5"
          >
            {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Brain className="h-3.5 w-3.5" />}
            Rewrite for Clarity
          </Button>
        </div>

        {aiSuggestion && (
          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 relative">
            <button onClick={() => setAiSuggestion(null)} className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600">
              <X className="h-4 w-4" />
            </button>
            <p className="text-sm font-medium text-accent mb-2">AI Suggested Description</p>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">{aiSuggestion}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => { setDescription(aiSuggestion); setAiSuggestion(null); }}
            >
              Use This
            </Button>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Urgency</label>
            <div className="flex gap-2">
              {["low", "medium", "high"].map((u) => (
                <button
                  key={u}
                  onClick={() => setUrgency(u)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    urgency === u
                      ? u === "high" ? "bg-red-500 text-white" : u === "medium" ? "bg-amber-500 text-white" : "bg-green-500 text-white"
                      : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                  }`}
                >
                  {u.charAt(0).toUpperCase() + u.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1 block">Tags</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add a tag..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(tagInput); setTagInput(""); } }}
              className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
            <Button type="button" variant="secondary" size="sm" onClick={() => { addTag(tagInput); setTagInput(""); }}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/10 text-accent text-sm">
                  <Tag className="h-3 w-3" />
                  {tag}
                  <button onClick={() => removeTag(tag)} className="hover:text-accent-dark"><X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <Button variant="secondary" onClick={() => router.back()}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!title || !description || !category || loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Post Request"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
