from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime


# User
class UserCreate(BaseModel):
    clerk_id: str
    name: str
    email: str
    role: Literal["need_help", "can_help", "both"] = "both"
    skills: list[str] = []
    interests: list[str] = []
    location: Optional[str] = None


class UserUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[Literal["need_help", "can_help", "both"]] = None
    skills: Optional[list[str]] = None
    interests: Optional[list[str]] = None
    location: Optional[str] = None


class UserResponse(BaseModel):
    id: str
    clerk_id: str
    name: str
    email: str
    role: str
    skills: list[str]
    interests: list[str]
    location: Optional[str]
    trust_score: int
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Request
class RequestCreate(BaseModel):
    user_id: str
    title: str
    description: str
    category: str
    urgency: Literal["low", "medium", "high"] = "medium"
    tags: list[str] = []


class RequestUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    urgency: Optional[Literal["low", "medium", "high"]] = None
    tags: Optional[list[str]] = None
    status: Optional[Literal["open", "solved"]] = None


class RequestResponse(BaseModel):
    id: str
    user_id: str
    title: str
    description: str
    category: str
    urgency: str
    tags: list[str]
    status: str
    created_at: datetime
    user: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# Helper Response
class HelperResponseCreate(BaseModel):
    request_id: str
    helper_id: str


class HelperResponseResponse(BaseModel):
    id: str
    request_id: str
    helper_id: str
    status: str
    created_at: datetime
    helper: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# Message
class MessageCreate(BaseModel):
    request_id: str
    sender_id: str
    receiver_id: str
    content: str


class MessageResponse(BaseModel):
    id: str
    request_id: str
    sender_id: str
    receiver_id: str
    content: str
    is_read: bool
    created_at: datetime
    sender: Optional[UserResponse] = None
    receiver: Optional[UserResponse] = None

    class Config:
        from_attributes = True


# Notification
class NotificationResponse(BaseModel):
    id: str
    user_id: str
    type: str
    content: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True


# Badge
class BadgeResponse(BaseModel):
    id: str
    name: str
    description: str
    icon: str

    class Config:
        from_attributes = True


# Leaderboard
class LeaderboardEntry(BaseModel):
    user: UserResponse
    requests_solved: int
    requests_helped: int
    rank: int


# Conversation
class ConversationResponse(BaseModel):
    request_id: str
    request: Optional[RequestResponse] = None
    other_user: Optional[UserResponse] = None
    last_message: Optional[MessageResponse] = None
    unread_count: int


# AI
class CategorizeRequest(BaseModel):
    title: str
    description: str


class CategorizeResponse(BaseModel):
    category: str
    confidence: float


class SuggestTagsRequest(BaseModel):
    description: str


class SuggestTagsResponse(BaseModel):
    tags: list[str]


class DetectUrgencyRequest(BaseModel):
    title: str
    description: str


class DetectUrgencyResponse(BaseModel):
    urgency: str
    confidence: float


class RewriteRequest(BaseModel):
    title: str
    description: str


class RewriteResponse(BaseModel):
    rewritten: str


class SuggestSkillsRequest(BaseModel):
    skills: list[str]
    interests: list[str]


class SuggestSkillsResponse(BaseModel):
    suggested_skills: list[str]
    suggested_interests: list[str]


class AiInsightsResponse(BaseModel):
    trending_categories: list[dict]
    matched_requests: int
    personalized_suggestion: str
