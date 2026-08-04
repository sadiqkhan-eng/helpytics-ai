const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, headers = {} } = options;

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  // Users
  getUser: (clerkId: string) => request<ApiUser>(`/users/${clerkId}`),
  upsertUser: (data: UpsertUserPayload) => request<ApiUser>("/users", { method: "POST", body: data }),
  updateUser: (id: string, data: Partial<ApiUser>) => request<ApiUser>(`/users/${id}`, { method: "PATCH", body: data }),
  getUsers: () => request<ApiUser[]>("/users"),

  // Requests
  getRequests: (params?: string) => request<ApiRequest[]>(`/requests${params ? `?${params}` : ""}`),
  getRequest: (id: string) => request<ApiRequest>(`/requests/${id}`),
  createRequest: (data: CreateRequestPayload) => request<ApiRequest>("/requests", { method: "POST", body: data }),
  updateRequest: (id: string, data: Partial<ApiRequest>) => request<ApiRequest>(`/requests/${id}`, { method: "PATCH", body: data }),

  // Helper Responses
  offerHelp: (requestId: string, helperId: string) =>
    request<ApiHelperResponse>("/helper-responses", { method: "POST", body: { requestId, helperId } }),
  getHelperResponses: (requestId: string) =>
    request<ApiHelperResponse[]>(`/helper-responses?requestId=${requestId}`),

  // Messages
  getMessages: (requestId: string) => request<ApiMessage[]>(`/messages?requestId=${requestId}`),
  sendMessage: (data: { requestId: string; senderId: string; receiverId: string; content: string }) => request<ApiMessage>("/messages", { method: "POST", body: data }),
  getConversations: (userId: string) => request<ApiConversation[]>(`/conversations/${userId}`),

  // Notifications
  getNotifications: (userId: string) => request<ApiNotification[]>(`/notifications?userId=${userId}`),
  markNotificationRead: (id: string) => request<void>(`/notifications/${id}/read`, { method: "PATCH" }),

  // Leaderboard
  getLeaderboard: () => request<ApiLeaderboardEntry[]>("/leaderboard"),

  // Badges
  getBadges: () => request<ApiBadge[]>("/badges"),

  // AI
  categorize: (title: string, description: string) =>
    request<AiCategorizeResponse>("/ai/categorize", { method: "POST", body: { title, description } }),
  suggestTags: (description: string) =>
    request<AiSuggestTagsResponse>("/ai/suggest-tags", { method: "POST", body: { description } }),
  detectUrgency: (title: string, description: string) =>
    request<AiDetectUrgencyResponse>("/ai/detect-urgency", { method: "POST", body: { title, description } }),
  rewrite: (title: string, description: string) =>
    request<AiRewriteResponse>("/ai/rewrite", { method: "POST", body: { title, description } }),
  suggestSkills: (skills: string[], interests: string[]) =>
    request<AiSuggestSkillsResponse>("/ai/suggest-skills", { method: "POST", body: { skills, interests } }),
  getAiInsights: (userId: string) =>
    request<AiInsightsResponse>(`/ai/insights?userId=${userId}`),
};

// Types
export interface ApiUser {
  id: string;
  clerkId: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  interests: string[];
  location: string | null;
  trustScore: number;
  isAdmin: boolean;
  createdAt: string;
}

export interface UpsertUserPayload {
  clerkId: string;
  name: string;
  email: string;
  role?: string;
  skills?: string[];
  interests?: string[];
  location?: string;
}

export interface ApiRequest {
  id: string;
  userId: string;
  user?: ApiUser;
  title: string;
  description: string;
  category: string;
  urgency: string;
  tags: string[];
  status: string;
  createdAt: string;
  helperResponses?: ApiHelperResponse[];
}

export interface CreateRequestPayload {
  userId: string;
  title: string;
  description: string;
  category: string;
  urgency: string;
  tags: string[];
}

export interface ApiHelperResponse {
  id: string;
  requestId: string;
  helperId: string;
  helper?: ApiUser;
  status: string;
  createdAt: string;
}

export interface ApiMessage {
  id: string;
  requestId: string;
  senderId: string;
  sender?: ApiUser;
  receiverId: string;
  receiver?: ApiUser;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface ApiConversation {
  requestId: string;
  request?: ApiRequest;
  otherUser?: ApiUser;
  lastMessage?: ApiMessage;
  unreadCount: number;
}

export interface ApiNotification {
  id: string;
  userId: string;
  type: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface ApiLeaderboardEntry {
  user: ApiUser;
  requestsSolved: number;
  requestsHelped: number;
  rank: number;
}

export interface ApiBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface AiCategorizeResponse {
  category: string;
  confidence: number;
}

export interface AiSuggestTagsResponse {
  tags: string[];
}

export interface AiDetectUrgencyResponse {
  urgency: string;
  confidence: number;
}

export interface AiRewriteResponse {
  rewritten: string;
}

export interface AiSuggestSkillsResponse {
  suggestedSkills: string[];
  suggestedInterests: string[];
}

export interface AiInsightsResponse {
  trendingCategories: { name: string; count: number }[];
  matchedRequests: number;
  personalizedSuggestion: string;
}
