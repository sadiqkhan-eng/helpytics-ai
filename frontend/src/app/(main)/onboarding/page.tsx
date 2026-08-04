"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button, Card } from "@/components/ui";
import { api } from "@/lib/api";
import { Brain, X, Plus, ArrowRight, Loader2 } from "lucide-react";

const SKILL_SUGGESTIONS = [
  "JavaScript", "Python", "React", "Node.js", "TypeScript", "SQL",
  "Machine Learning", "Data Analysis", "UI/UX Design", "Graphic Design",
  "Writing", "Public Speaking", "Mathematics", "Physics", "Chemistry",
  "Accounting", "Marketing", "Video Editing", "Photography", "Music",
];

const ROLE_OPTIONS = [
  { value: "need_help", label: "Need Help", description: "I want to find help for my problems" },
  { value: "can_help", label: "Can Help", description: "I want to help others with my skills" },
  { value: "both", label: "Both", description: "I want to help others and get help when needed" },
];

export default function OnboardingPage() {
  const { user } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState("both");
  const [skills, setSkills] = useState<string[]>([]);
  const [interests, setInterests] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [interestInput, setInterestInput] = useState("");
  const [aiSuggestions, setAiSuggestions] = useState<{ skills: string[]; interests: string[] } | null>(null);
  const [loading, setLoading] = useState(false);

  const addTag = (tag: string, list: string[], setList: (v: string[]) => void) => {
    if (tag.trim() && !list.includes(tag.trim())) {
      setList([...list, tag.trim()]);
    }
  };

  const removeTag = (tag: string, list: string[], setList: (v: string[]) => void) => {
    setList(list.filter((t) => t !== tag));
  };

  const fetchAiSuggestions = async () => {
    if (skills.length === 0 && interests.length === 0) return;
    setLoading(true);
    try {
      const res = await api.suggestSkills(skills, interests);
      setAiSuggestions({ skills: res.suggestedSkills, interests: res.suggestedInterests });
    } catch {
      // AI endpoint unavailable — provide fallback suggestions
      setAiSuggestions({
        skills: SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).slice(0, 5),
        interests: ["Web Development", "Data Science", "Mobile Apps", "Cloud Computing", "DevOps"],
      });
    }
    setLoading(false);
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await api.upsertUser({
        clerkId: user.id,
        name: user.fullName || user.firstName || "User",
        email: user.emailAddresses[0]?.emailAddress || "",
        role,
        skills,
        interests,
        location,
      });
      router.push("/dashboard");
    } catch (err) {
      console.error("Onboarding failed:", err);
      router.push("/dashboard");
    }
  };

  const TagInput = ({
    placeholder,
    value,
    onChange,
    list,
    onAdd,
    onRemove,
  }: {
    placeholder: string;
    value: string;
    onChange: (v: string) => void;
    list: string[];
    onAdd: () => void;
    onRemove: (tag: string) => void;
  }) => (
    <div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onAdd(); onChange(""); } }}
          className="flex-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
        />
        <Button type="button" variant="secondary" size="sm" onClick={() => { onAdd(); onChange(""); }}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      {list.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {list.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/10 text-accent text-sm">
              {tag}
              <button onClick={() => onRemove(tag)} className="hover:text-accent-dark">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">What brings you here?</h2>
            <p className="text-neutral-600 dark:text-neutral-400">Choose your primary role on Helplytics AI.</p>
            <div className="grid gap-3">
              {ROLE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRole(opt.value)}
                  className={`text-left p-4 rounded-xl border-2 transition-colors ${
                    role === opt.value
                      ? "border-accent bg-accent/5"
                      : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600"
                  }`}
                >
                  <div className="font-medium text-neutral-900 dark:text-white">{opt.label}</div>
                  <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{opt.description}</div>
                </button>
              ))}
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">What are your skills?</h2>
            <p className="text-neutral-600 dark:text-neutral-400">Add skills you can offer help with.</p>
            <TagInput
              placeholder="Type a skill and press Enter..."
              value={skillInput}
              onChange={setSkillInput}
              list={skills}
              onAdd={() => { addTag(skillInput, skills, setSkills); setSkillInput(""); }}
              onRemove={(tag) => removeTag(tag, skills, setSkills)}
            />
            <div className="flex flex-wrap gap-2">
              {SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).slice(0, 10).map((s) => (
                <button
                  key={s}
                  onClick={() => addTag(s, skills, setSkills)}
                  className="px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 text-xs text-neutral-600 dark:text-neutral-400 hover:border-accent hover:text-accent transition-colors"
                >
                  + {s}
                </button>
              ))}
            </div>
            {skills.length > 0 && (
              <Button variant="ghost" size="sm" onClick={fetchAiSuggestions} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Brain className="h-4 w-4" />}
                Get AI Suggestions
              </Button>
            )}
            {aiSuggestions && aiSuggestions.skills.length > 0 && (
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                <p className="text-sm font-medium text-accent mb-2">AI Suggested Skills</p>
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.skills.map((s) => (
                    <button
                      key={s}
                      onClick={() => addTag(s, skills, setSkills)}
                      className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs hover:bg-accent/20 transition-colors"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">What are your interests?</h2>
            <p className="text-neutral-600 dark:text-neutral-400">Add topics you want help with or learn about.</p>
            <TagInput
              placeholder="Type an interest and press Enter..."
              value={interestInput}
              onChange={setInterestInput}
              list={interests}
              onAdd={() => { addTag(interestInput, interests, setInterests); setInterestInput(""); }}
              onRemove={(tag) => removeTag(tag, interests, setInterests)}
            />
            {aiSuggestions && aiSuggestions.interests.length > 0 && (
              <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                <p className="text-sm font-medium text-accent mb-2">AI Suggested Interests</p>
                <div className="flex flex-wrap gap-2">
                  {aiSuggestions.interests.map((s) => (
                    <button
                      key={s}
                      onClick={() => addTag(s, interests, setInterests)}
                      className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs hover:bg-accent/20 transition-colors"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">Where are you located?</h2>
            <p className="text-neutral-600 dark:text-neutral-400">Optional — helps find local help requests.</p>
            <input
              type="text"
              placeholder="e.g., Islamabad, Pakistan"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
        );
      default:
        return null;
    }
  };

  const totalSteps = 4;

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950 px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <Brain className="h-4 w-4" />
            Step {step + 1} of {totalSteps}
          </div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Set up your profile</h1>
        </div>
        <Card>
          {renderStep()}
          <div className="flex justify-between mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            {step > 0 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
            ) : <div />}
            {step < totalSteps - 1 ? (
              <Button onClick={() => setStep(step + 1)}>
                Continue <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Complete Setup"}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
