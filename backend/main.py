from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from datetime import datetime
import uuid

from database import engine, get_db, Base
from models import (
    UserModel, RequestModel, HelperResponseModel, MessageModel,
    NotificationModel, BadgeModel, UserBadgeModel,
)
from schemas import (
    UserCreate, UserUpdate, UserResponse,
    RequestCreate, RequestUpdate, RequestResponse,
    HelperResponseCreate, HelperResponseResponse,
    MessageCreate, MessageResponse,
    NotificationResponse, BadgeResponse,
    LeaderboardEntry, ConversationResponse,
    CategorizeRequest, CategorizeResponse,
    SuggestTagsRequest, SuggestTagsResponse,
    DetectUrgencyRequest, DetectUrgencyResponse,
    RewriteRequest, RewriteResponse,
    SuggestSkillsRequest, SuggestSkillsResponse,
    AiInsightsResponse,
)
from ai_features import (
    categorize, suggest_tags, detect_urgency, rewrite, suggest_skills,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Helplytics AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================== USERS ====================

@app.post("/api/users", response_model=UserResponse)
def upsert_user(user: UserCreate, db: Session = Depends(get_db)):
    existing = db.query(UserModel).filter(UserModel.clerk_id == user.clerk_id).first()
    if existing:
        existing.name = user.name
        existing.email = user.email
        if user.role is not None:
            existing.role = user.role
        if user.skills is not None:
            existing.skills = user.skills
        if user.interests is not None:
            existing.interests = user.interests
        if user.location is not None:
            existing.location = user.location
        db.commit()
        db.refresh(existing)
        return existing
    new_user = UserModel(
        id=str(uuid.uuid4()),
        clerk_id=user.clerk_id,
        name=user.name,
        email=user.email,
        role=user.role,
        skills=user.skills,
        interests=user.interests,
        location=user.location,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.get("/api/users", response_model=list[UserResponse])
def get_users(db: Session = Depends(get_db)):
    return db.query(UserModel).all()


@app.get("/api/users/{clerk_id}", response_model=UserResponse)
def get_user(clerk_id: str, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.clerk_id == clerk_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@app.patch("/api/users/{user_id}", response_model=UserResponse)
def update_user(user_id: str, data: UserUpdate, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user


# ==================== REQUESTS ====================

@app.post("/api/requests", response_model=RequestResponse)
def create_request(req: RequestCreate, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.id == req.user_id).first()
    if not user:
        raise HTTPException(status_code=400, detail=f"User with id '{req.user_id}' not found")
    new_req = RequestModel(
        id=str(uuid.uuid4()),
        user_id=req.user_id,
        title=req.title,
        description=req.description,
        category=req.category,
        urgency=req.urgency,
        tags=req.tags,
    )
    db.add(new_req)
    db.commit()
    db.refresh(new_req)
    new_req.user = user
    return new_req


@app.get("/api/requests", response_model=list[RequestResponse])
def get_requests(
    limit: int = Query(50, ge=1, le=100),
    category: str = Query(None),
    urgency: str = Query(None),
    status: str = Query(None),
    user_id: str = Query(None),
    db: Session = Depends(get_db),
):
    query = db.query(RequestModel).options(joinedload(RequestModel.user))
    if category:
        query = query.filter(RequestModel.category == category)
    if urgency:
        query = query.filter(RequestModel.urgency == urgency)
    if status:
        query = query.filter(RequestModel.status == status)
    if user_id:
        query = query.filter(RequestModel.user_id == user_id)
    return query.order_by(RequestModel.created_at.desc()).limit(limit).all()


@app.get("/api/requests/{req_id}", response_model=RequestResponse)
def get_request(req_id: str, db: Session = Depends(get_db)):
    req = db.query(RequestModel).options(joinedload(RequestModel.user)).filter(RequestModel.id == req_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found")
    return req


@app.patch("/api/requests/{req_id}", response_model=RequestResponse)
def update_request(req_id: str, data: RequestUpdate, db: Session = Depends(get_db)):
    req = db.query(RequestModel).options(joinedload(RequestModel.user)).filter(RequestModel.id == req_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found")
    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(req, key, value)
    db.commit()
    db.refresh(req)
    return req


# ==================== HELPER RESPONSES ====================

@app.post("/api/helper-responses", response_model=HelperResponseResponse)
def offer_help(data: HelperResponseCreate, db: Session = Depends(get_db)):
    request = db.query(RequestModel).filter(RequestModel.id == data.request_id).first()
    if not request:
        raise HTTPException(status_code=400, detail=f"Request with id '{data.request_id}' not found")
    helper = db.query(UserModel).filter(UserModel.id == data.helper_id).first()
    if not helper:
        raise HTTPException(status_code=400, detail=f"User with id '{data.helper_id}' not found")

    existing = db.query(HelperResponseModel).filter(
        HelperResponseModel.request_id == data.request_id,
        HelperResponseModel.helper_id == data.helper_id,
    ).first()
    if existing:
        raise HTTPException(status_code=400, detail="Already offered to help")

    response = HelperResponseModel(
        id=str(uuid.uuid4()),
        request_id=data.request_id,
        helper_id=data.helper_id,
    )
    db.add(response)

    notif = NotificationModel(
        id=str(uuid.uuid4()),
        user_id=request.user_id,
        type="help_offer",
        content=f"Someone offered to help with your request: {request.title}",
    )
    db.add(notif)
    db.commit()
    db.refresh(response)
    response.helper = helper
    return response


@app.get("/api/helper-responses", response_model=list[HelperResponseResponse])
def get_helper_responses(requestId: str = Query(...), db: Session = Depends(get_db)):
    responses = db.query(HelperResponseModel).options(
        joinedload(HelperResponseModel.helper)
    ).filter(HelperResponseModel.request_id == requestId).all()
    return responses


# ==================== MESSAGES ====================

@app.post("/api/messages", response_model=MessageResponse)
def send_message(data: MessageCreate, db: Session = Depends(get_db)):
    request = db.query(RequestModel).filter(RequestModel.id == data.request_id).first()
    if not request:
        raise HTTPException(status_code=400, detail=f"Request with id '{data.request_id}' not found")
    sender = db.query(UserModel).filter(UserModel.id == data.sender_id).first()
    if not sender:
        raise HTTPException(status_code=400, detail=f"User with id '{data.sender_id}' not found")
    receiver = db.query(UserModel).filter(UserModel.id == data.receiver_id).first()
    if not receiver:
        raise HTTPException(status_code=400, detail=f"User with id '{data.receiver_id}' not found")

    msg = MessageModel(
        id=str(uuid.uuid4()),
        request_id=data.request_id,
        sender_id=data.sender_id,
        receiver_id=data.receiver_id,
        content=data.content,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    return msg


@app.get("/api/messages", response_model=list[MessageResponse])
def get_messages(requestId: str = Query(...), db: Session = Depends(get_db)):
    messages = db.query(MessageModel).options(
        joinedload(MessageModel.sender),
        joinedload(MessageModel.receiver),
    ).filter(MessageModel.request_id == requestId).order_by(MessageModel.created_at.asc()).all()
    return messages


@app.get("/api/conversations/{clerk_id}", response_model=list[ConversationResponse])
def get_conversations(clerk_id: str, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.clerk_id == clerk_id).first()
    if not user:
        return []

    request_ids = set()
    reqs = db.query(RequestModel).filter(RequestModel.user_id == user.id).all()
    for r in reqs:
        request_ids.add(r.id)
    helper_resps = db.query(HelperResponseModel).filter(HelperResponseModel.helper_id == user.id).all()
    for hr in helper_resps:
        request_ids.add(hr.request_id)

    conversations = []
    for rid in request_ids:
        req = db.query(RequestModel).options(joinedload(RequestModel.user)).filter(RequestModel.id == rid).first()
        if not req:
            continue

        if req.user_id != user.id:
            other_user_id = req.user_id
        else:
            hr = db.query(HelperResponseModel).filter(
                HelperResponseModel.request_id == rid,
                HelperResponseModel.helper_id != user.id,
            ).first()
            other_user_id = hr.helper_id if hr else None

        other_user = db.query(UserModel).filter(UserModel.id == other_user_id).first() if other_user_id else None

        last_msg = db.query(MessageModel).filter(
            MessageModel.request_id == rid
        ).order_by(MessageModel.created_at.desc()).first()

        unread = db.query(MessageModel).filter(
            MessageModel.request_id == rid,
            MessageModel.receiver_id == user.id,
            MessageModel.is_read == False,
        ).count()

        conversations.append(ConversationResponse(
            request_id=rid,
            request=req,
            other_user=other_user,
            last_message=last_msg,
            unread_count=unread,
        ))

    epoch = datetime.min
    return sorted(conversations, key=lambda c: c.last_message.created_at if c.last_message else epoch, reverse=True)


# ==================== NOTIFICATIONS ====================

@app.get("/api/notifications", response_model=list[NotificationResponse])
def get_notifications(userId: str = Query(...), db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.clerk_id == userId).first()
    if not user:
        return []
    return db.query(NotificationModel).filter(
        NotificationModel.user_id == user.id
    ).order_by(NotificationModel.created_at.desc()).all()


@app.patch("/api/notifications/{notif_id}/read")
def mark_notification_read(notif_id: str, db: Session = Depends(get_db)):
    notif = db.query(NotificationModel).filter(NotificationModel.id == notif_id).first()
    if not notif:
        raise HTTPException(status_code=404, detail="Notification not found")
    notif.is_read = True
    db.commit()
    return {"ok": True}


# ==================== LEADERBOARD ====================

@app.get("/api/leaderboard", response_model=list[LeaderboardEntry])
def get_leaderboard(db: Session = Depends(get_db)):
    users = db.query(UserModel).order_by(UserModel.trust_score.desc()).limit(20).all()
    entries = []
    for i, user in enumerate(users):
        solved = db.query(HelperResponseModel).join(RequestModel).filter(
            HelperResponseModel.helper_id == user.id,
            RequestModel.status == "solved",
        ).count()
        helped = db.query(HelperResponseModel).filter(
            HelperResponseModel.helper_id == user.id
        ).count()
        entries.append(LeaderboardEntry(
            user=user,
            requests_solved=solved,
            requests_helped=helped,
            rank=i + 1,
        ))
    return entries


# ==================== BADGES ====================

@app.get("/api/badges", response_model=list[BadgeResponse])
def get_badges(db: Session = Depends(get_db)):
    return db.query(BadgeModel).all()


# ==================== AI ENDPOINTS ====================

@app.post("/api/ai/categorize", response_model=CategorizeResponse)
def ai_categorize(data: CategorizeRequest):
    category, confidence = categorize(data.title, data.description)
    return CategorizeResponse(category=category, confidence=confidence)


@app.post("/api/ai/suggest-tags", response_model=SuggestTagsResponse)
def ai_suggest_tags(data: SuggestTagsRequest):
    tags = suggest_tags(data.description)
    return SuggestTagsResponse(tags=tags)


@app.post("/api/ai/detect-urgency", response_model=DetectUrgencyResponse)
def ai_detect_urgency(data: DetectUrgencyRequest):
    urgency, confidence = detect_urgency(data.title, data.description)
    return DetectUrgencyResponse(urgency=urgency, confidence=confidence)


@app.post("/api/ai/rewrite", response_model=RewriteResponse)
def ai_rewrite(data: RewriteRequest):
    result = rewrite(data.title, data.description)
    return RewriteResponse(rewritten=result)


@app.post("/api/ai/suggest-skills", response_model=SuggestSkillsResponse)
def ai_suggest_skills(data: SuggestSkillsRequest):
    skills, interests = suggest_skills(data.skills, data.interests)
    return SuggestSkillsResponse(suggested_skills=skills, suggested_interests=interests)


@app.get("/api/ai/insights", response_model=AiInsightsResponse)
def ai_insights(userId: str = Query(...), db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.clerk_id == userId).first()

    cat_counts = db.query(
        RequestModel.category, func.count(RequestModel.id)
    ).group_by(RequestModel.category).order_by(func.count(RequestModel.id).desc()).limit(5).all()

    trending = [{"name": c, "count": n} for c, n in cat_counts]

    matched = 0
    suggestion = "Complete your profile to get personalized insights."
    if user and user.skills:
        for req in db.query(RequestModel).filter(RequestModel.status == "open").all():
            if any(tag.lower() in [s.lower() for s in user.skills] for tag in req.tags):
                matched += 1
        skill_names = ", ".join(user.skills[:3])
        suggestion = f"Based on your skills in {skill_names}, you could help {matched} people right now."

    return AiInsightsResponse(
        trending_categories=trending,
        matched_requests=matched,
        personalized_suggestion=suggestion,
    )


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "Helplytics AI API"}
