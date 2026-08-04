"""Seed the database with realistic demo data."""
import uuid
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from database import engine, SessionLocal, Base
from models import (
    UserModel, RequestModel, HelperResponseModel,
    MessageModel, NotificationModel, BadgeModel, UserBadgeModel,
)

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# Clear existing data
for model in [UserBadgeModel, BadgeModel, NotificationModel, MessageModel, HelperResponseModel, RequestModel, UserModel]:
    db.query(model).delete()
db.commit()

# Users
users = [
    UserModel(id="u1", clerk_id="c1", name="Ahmad Khan", email="ahmad@example.com", role="can_help",
              skills=["JavaScript", "React", "Node.js", "TypeScript"], interests=["Web Dev", "AI"],
              location="Islamabad", trust_score=450),
    UserModel(id="u2", clerk_id="c2", name="Sara Ali", email="sara@example.com", role="both",
              skills=["Python", "Machine Learning", "Data Analysis"], interests=["Data Science", "NLP"],
              location="Lahore", trust_score=380),
    UserModel(id="u3", clerk_id="c3", name="Usman Raza", email="usman@example.com", role="can_help",
              skills=["UI/UX Design", "Figma", "Graphic Design"], interests=["Design Systems", "Branding"],
              location="Karachi", trust_score=320),
    UserModel(id="u4", clerk_id="c4", name="Fatima Noor", email="fatima@example.com", role="both",
              skills=["Writing", "Content Strategy", "Math"], interests=["Creative Writing", "Education"],
              location="Peshawar", trust_score=280),
    UserModel(id="u5", clerk_id="c5", name="Hassan Mirza", email="hassan@example.com", role="can_help",
              skills=["AWS", "Docker", "DevOps", "Linux"], interests=["Cloud Architecture", "Security"],
              location="Islamabad", trust_score=240),
    UserModel(id="u6", clerk_id="c6", name="Ayesha Siddiqui", email="ayesha@example.com", role="need_help",
              skills=["JavaScript"], interests=["Web Dev", "React", "Frontend"],
              location="Lahore", trust_score=190),
    UserModel(id="u7", clerk_id="c7", name="Bilal Ahmad", email="bilal@example.com", role="both",
              skills=["Python", "SQL", "Data Visualization"], interests=["Data Science", "Analytics"],
              location="Karachi", trust_score=150),
    UserModel(id="u8", clerk_id="c8", name="Zainab Hussain", email="zainab@example.com", role="can_help",
              skills=["React", "TypeScript", "CSS", "Tailwind"], interests=["Frontend", "Design Systems"],
              location="Multan", trust_score=120),
    UserModel(id="u9", clerk_id="c9", name="Omar Farooq", email="omar@example.com", role="need_help",
              skills=["Excel"], interests=["Finance", "Data Analysis", "Accounting"],
              location="Faisalabad", trust_score=80),
    UserModel(id="u10", clerk_id="c10", name="Mariam Iqbal", email="mariam@example.com", role="both",
               skills=["Photography", "Video Editing", "Adobe Premiere"], interests=["Content Creation", "Social Media"],
               location="Rawalpindi", trust_score=200),
]
db.add_all(users)
db.commit()

# Requests
requests = [
    RequestModel(id="r1", user_id="u6", title="Need help with React useEffect cleanup",
                 description="I'm building a Next.js app and my useEffect keeps causing memory leaks. The cleanup function isn't working properly with my API subscriptions. I've tried returning a cleanup function but components still re-render infinitely.",
                 category="Programming", urgency="high", tags=["React", "Next.js", "Hooks"], status="open"),
    RequestModel(id="r2", user_id="u9", title="Python pandas groupby help",
                 description="I have a CSV dataset of student exam scores and I need to calculate average grades per department. My current groupby syntax isn't working. Can someone walk me through the correct approach?",
                 category="Data Science", urgency="medium", tags=["Python", "Pandas", "Data"], status="open"),
    RequestModel(id="r3", user_id="u4", title="Portfolio website design review",
                 description="I just finished my portfolio website and would love some feedback on the layout, color scheme, and overall user experience. It's a minimal design targeting creative professionals.",
                 category="Design", urgency="low", tags=["UI/UX", "Portfolio", "Review"], status="open"),
    RequestModel(id="r4", user_id="u10", title="AWS S3 + CloudFront deployment ASAP",
                 description="I need to deploy my Next.js static site to AWS before tomorrow's client presentation. I've configured S3 but CloudFront distribution is failing. The SSL certificate won't validate.",
                 category="Programming", urgency="high", tags=["AWS", "DevOps", "Deployment"], status="open"),
    RequestModel(id="r5", user_id="u6", title="Linear algebra eigenvalue tutoring",
                 description="I have an exam next week and I'm struggling with eigenvalues, eigenvectors, and diagonalization. Can someone explain the concepts with step-by-step examples?",
                 category="Math", urgency="medium", tags=["Math", "Linear Algebra", "Tutoring"], status="open"),
    RequestModel(id="r6", user_id="u9", title="Resume writing for tech jobs",
                 description="I'm transitioning from finance to data analytics. Need help rewriting my resume to highlight transferable skills and make it ATS-friendly for tech companies.",
                 category="Career", urgency="medium", tags=["Resume", "Career", "Writing"], status="open"),
    RequestModel(id="r7", user_id="u4", title="SQL query optimization help",
                 description="My PostgreSQL query takes 30 seconds to run on a 100K row table. I need help adding proper indexes and rewriting the query for better performance.",
                 category="Programming", urgency="medium", tags=["SQL", "PostgreSQL", "Performance"], status="solved"),
    RequestModel(id="r8", user_id="u7", title="Machine Learning model evaluation",
                 description="I trained a classification model but I'm confused about which metrics to use. Accuracy is 95% but I suspect the data is imbalanced. Help with precision, recall, F1?",
                 category="Data Science", urgency="low", tags=["ML", "Statistics", "Evaluation"], status="open"),
    RequestModel(id="r9", user_id="u10", title="Content strategy for YouTube channel",
                 description="I'm starting a tech tutorial YouTube channel. Need advice on content planning, thumbnail design, SEO, and growth strategies for the first 1000 subscribers.",
                 category="Writing", urgency="low", tags=["Content", "YouTube", "Marketing"], status="open"),
    RequestModel(id="r10", user_id="u6", title="Docker container networking help",
                  description="I'm trying to connect a React frontend container to a Node.js backend container using Docker Compose. The containers can't communicate on the network.",
                  category="Programming", urgency="high", tags=["Docker", "DevOps", "Networking"], status="open"),
    RequestModel(id="r11", user_id="u4", title="Figma to code handoff guidance",
                  description="I have Figma designs for a landing page. Need help understanding how to extract measurements, assets, and CSS values for developer handoff.",
                  category="Design", urgency="low", tags=["Figma", "Design", "Frontend"], status="open"),
    RequestModel(id="r12", user_id="u9", title="Excel pivot table for financial analysis",
                  description="I need to create a dynamic pivot table that summarizes quarterly expenses by department with conditional formatting. My current attempt shows incorrect totals.",
                  category="Data Science", urgency="medium", tags=["Excel", "Finance", "Data"], status="open"),
    RequestModel(id="r13", user_id="u7", title="Git rebase vs merge conflict resolution",
                  description="My team has divergent branches and I'm getting merge conflicts. Should I use rebase or merge? How do I resolve conflicts without losing work?",
                  category="Programming", urgency="medium", tags=["Git", "Version Control", "Collaboration"], status="open"),
    RequestModel(id="r14", user_id="u10", title="Lightroom color grading for portraits",
                  description="I want to achieve a cinematic look for portrait photography. Need guidance on color temperature, tone curves, and HSL adjustments in Lightroom.",
                  category="Design", urgency="low", tags=["Photography", "Lightroom", "Editing"], status="open"),
    RequestModel(id="r15", user_id="u6", title="React Native state management",
                  description="My React Native app has complex state across multiple screens. I'm considering Redux Toolkit vs Zustand vs Context. Which is best for a medium-sized app?",
                  category="Programming", urgency="medium", tags=["React Native", "State Management", "Mobile"], status="open"),
]
db.add_all(requests)
db.commit()

# Helper responses
helpers = [
    HelperResponseModel(id="hr1", request_id="r1", helper_id="u1", status="accepted"),
    HelperResponseModel(id="hr2", request_id="r1", helper_id="u8", status="offered"),
    HelperResponseModel(id="hr3", request_id="r2", helper_id="u2", status="accepted"),
    HelperResponseModel(id="hr4", request_id="r3", helper_id="u3", status="offered"),
    HelperResponseModel(id="hr5", request_id="r4", helper_id="u5", status="accepted"),
    HelperResponseModel(id="hr6", request_id="r5", helper_id="u4", status="offered"),
    HelperResponseModel(id="hr7", request_id="r7", helper_id="u1", status="accepted"),
    HelperResponseModel(id="hr8", request_id="r8", helper_id="u2", status="offered"),
]
db.add_all(helpers)
db.commit()

# Messages
messages = [
    MessageModel(id="m1", request_id="r1", sender_id="u1", receiver_id="u6",
                 content="Hi! I saw your React hooks issue. The cleanup function needs to return before the next effect runs. Can you share your code?"),
    MessageModel(id="m2", request_id="r1", sender_id="u6", receiver_id="u1",
                 content="Sure! Here's my component... I'm using useEffect with an async function inside."),
    MessageModel(id="m3", request_id="r1", sender_id="u1", receiver_id="u6",
                 content="I see the issue. You need to wrap the async part in an IIFE or use a separate async function. Let me send you a fix."),
    MessageModel(id="m4", request_id="r2", sender_id="u2", receiver_id="u9",
                 content="For groupby, try: df.groupby('department')['score'].mean().reset_index()"),
    MessageModel(id="m5", request_id="r2", sender_id="u9", receiver_id="u2",
                 content="That worked! Thanks so much. One more question - how do I sort by the average?"),
]
db.add_all(messages)
db.commit()

# Badges
badges = [
    BadgeModel(id="b1", name="First Request", description="Posted your first help request", icon="🎯"),
    BadgeModel(id="b2", name="First Helper", description="Offered help for the first time", icon="🤝"),
    BadgeModel(id="b3", name="5 Requests Solved", description="Helped solve 5 requests", icon="⭐"),
    BadgeModel(id="b4", name="10 Requests Solved", description="Helped solve 10 requests", icon="🏆"),
    BadgeModel(id="b5", name="Community Star", description="Reached 400+ trust score", icon="🌟"),
    BadgeModel(id="b6", name="Trusted Helper", description="Reached 300+ trust score", icon="🛡️"),
]
db.add_all(badges)
db.commit()

# User badges
user_badges = [
    UserBadgeModel(id="ub1", user_id="u1", badge_id="b2"),
    UserBadgeModel(id="ub2", user_id="u1", badge_id="b3"),
    UserBadgeModel(id="ub3", user_id="u1", badge_id="b4"),
    UserBadgeModel(id="ub4", user_id="u1", badge_id="b5"),
    UserBadgeModel(id="ub5", user_id="u1", badge_id="b6"),
    UserBadgeModel(id="ub6", user_id="u2", badge_id="b2"),
    UserBadgeModel(id="ub7", user_id="u2", badge_id="b3"),
    UserBadgeModel(id="ub8", user_id="u3", badge_id="b2"),
    UserBadgeModel(id="ub9", user_id="u6", badge_id="b1"),
    UserBadgeModel(id="ub10", user_id="u9", badge_id="b1"),
]
db.add_all(user_badges)
db.commit()

print(f"Seeded: {len(users)} users, {len(requests)} requests, {len(messages)} messages, {len(badges)} badges")
db.close()
