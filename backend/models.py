from sqlalchemy import Column, String, Integer, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base


def utcnow():
    return datetime.utcnow()


class UserModel(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    clerk_id = Column(String, unique=True, index=True, nullable=False)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    role = Column(String, default="both")
    skills = Column(JSON, default=list)
    interests = Column(JSON, default=list)
    location = Column(String, nullable=True)
    trust_score = Column(Integer, default=0)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utcnow)

    requests = relationship("RequestModel", back_populates="user")
    helper_responses = relationship("HelperResponseModel", back_populates="helper")
    sent_messages = relationship("MessageModel", foreign_keys="MessageModel.sender_id", back_populates="sender")
    received_messages = relationship("MessageModel", foreign_keys="MessageModel.receiver_id", back_populates="receiver")
    user_badges = relationship("UserBadgeModel", back_populates="user")


class RequestModel(Base):
    __tablename__ = "requests"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)
    urgency = Column(String, default="medium")
    tags = Column(JSON, default=list)
    status = Column(String, default="open")
    created_at = Column(DateTime, default=utcnow)

    user = relationship("UserModel", back_populates="requests")
    helper_responses = relationship("HelperResponseModel", back_populates="request")
    messages = relationship("MessageModel", back_populates="request")


class HelperResponseModel(Base):
    __tablename__ = "helper_responses"

    id = Column(String, primary_key=True, index=True)
    request_id = Column(String, ForeignKey("requests.id"), nullable=False)
    helper_id = Column(String, ForeignKey("users.id"), nullable=False)
    status = Column(String, default="offered")
    created_at = Column(DateTime, default=utcnow)

    request = relationship("RequestModel", back_populates="helper_responses")
    helper = relationship("UserModel", back_populates="helper_responses")


class MessageModel(Base):
    __tablename__ = "messages"

    id = Column(String, primary_key=True, index=True)
    request_id = Column(String, ForeignKey("requests.id"), nullable=False)
    sender_id = Column(String, ForeignKey("users.id"), nullable=False)
    receiver_id = Column(String, ForeignKey("users.id"), nullable=False)
    content = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utcnow)

    request = relationship("RequestModel", back_populates="messages")
    sender = relationship("UserModel", foreign_keys=[sender_id], back_populates="sent_messages")
    receiver = relationship("UserModel", foreign_keys=[receiver_id], back_populates="received_messages")


class NotificationModel(Base):
    __tablename__ = "notifications"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    type = Column(String, nullable=False)
    content = Column(Text, nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utcnow)


class BadgeModel(Base):
    __tablename__ = "badges"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(Text, nullable=False)
    icon = Column(String, nullable=False)
    user_badges = relationship("UserBadgeModel", back_populates="badge")


class UserBadgeModel(Base):
    __tablename__ = "user_badges"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    badge_id = Column(String, ForeignKey("badges.id"), nullable=False)
    earned_at = Column(DateTime, default=utcnow)

    user = relationship("UserModel", back_populates="user_badges")
    badge = relationship("BadgeModel", back_populates="user_badges")
