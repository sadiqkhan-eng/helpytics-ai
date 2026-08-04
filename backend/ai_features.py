import os
import json
import re
from collections import Counter
from dotenv import load_dotenv

load_dotenv()

# ==================== GEMINI CLIENT ====================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = "gemini-2.5-flash"

_gemini_client = None


def _get_gemini():
    """Lazy-init Gemini client. Returns None if API key is missing."""
    global _gemini_client
    if _gemini_client is not None:
        return _gemini_client
    if not GEMINI_API_KEY:
        return None
    try:
        import google.generativeai as genai
        genai.configure(api_key=GEMINI_API_KEY)
        _gemini_client = genai.GenerativeModel(GEMINI_MODEL)
        return _gemini_client
    except Exception:
        return None


def _parse_json(text: str) -> dict:
    """Extract JSON from Gemini response, handling markdown code blocks."""
    cleaned = text.strip()
    if cleaned.startswith("```"):
        lines = cleaned.split("\n")
        lines = [l for l in lines if not l.strip().startswith("```")]
        cleaned = "\n".join(lines)
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"\{.*\}", cleaned, re.DOTALL)
        if match:
            return json.loads(match.group())
        return {}


# ==================== RULE-BASED FALLBACKS ====================

CATEGORY_KEYWORDS = {
    "Programming": [
        "javascript", "python", "react", "node", "typescript", "code", "coding",
        "programming", "developer", "api", "database", "sql", "html", "css",
        "frontend", "backend", "fullstack", "nextjs", "vue", "angular", "java",
        "c++", "rust", "golang", "php", "ruby", "swift", "kotlin", "debug",
        "git", "docker", "kubernetes", "aws", "cloud", "devops", "deploy",
    ],
    "Data Science": [
        "data", "analysis", "machine learning", "ml", "ai", "artificial intelligence",
        "statistics", "pandas", "numpy", "tensorflow", "pytorch", "model",
        "dataset", "visualization", "analytics", "deep learning", "neural",
        "regression", "classification", "clustering", "nlp", "prediction",
    ],
    "Design": [
        "design", "ui", "ux", "figma", "photoshop", "illustrator", "logo",
        "branding", "typography", "layout", "wireframe", "prototype", "mockup",
        "graphic", "visual", "interface", "usability", "accessibility",
    ],
    "Writing": [
        "writing", "essay", "article", "blog", "content", "copywriting",
        "proofreading", "editing", "grammar", "creative writing", "academic",
        "report", "documentation", "technical writing", "storytelling",
    ],
    "Math": [
        "math", "mathematics", "algebra", "calculus", "geometry", "statistics",
        "probability", "linear algebra", "equation", "formula", "theorem",
        "proof", "arithmetic", "trigonometry", "discrete math",
    ],
    "Language": [
        "language", "english", "spanish", "french", "german", "chinese",
        "arabic", "translation", "grammar", "vocabulary", "fluency",
        "conversation", "tutoring", "learning", "pronunciation",
    ],
    "Career": [
        "career", "resume", "cv", "interview", "job", "hiring", "salary",
        "portfolio", "linkedin", "networking", "mentorship", "professional",
        "freelance", "startup", "business",
    ],
}

URGENCY_KEYWORDS = {
    "high": [
        "urgent", "asap", "emergency", "deadline", "today", "tomorrow",
        "immediately", "critical", "help me", "desperate", "exam tomorrow",
        "due today", "last minute", "hurry", "quick", "rush",
    ],
    "medium": [
        "soon", "this week", "needed", "important", "please help",
        "looking for", "trying to", "struggling with", "need guidance",
    ],
    "low": [
        "whenever", "no rush", "curious", "interested", "learning",
        "when you can", "at your convenience", "exploring", "casual",
    ],
}

SKILL_GRAPH = {
    "JavaScript": ["TypeScript", "React", "Node.js", "Vue.js", "Angular", "Next.js", "Express.js"],
    "Python": ["Django", "Flask", "FastAPI", "Pandas", "NumPy", "Machine Learning", "Data Analysis"],
    "React": ["JavaScript", "TypeScript", "Next.js", "Redux", "React Native", "CSS"],
    "TypeScript": ["JavaScript", "React", "Node.js", "Angular", "Next.js"],
    "Node.js": ["JavaScript", "TypeScript", "Express.js", "MongoDB", "REST API"],
    "Machine Learning": ["Python", "TensorFlow", "PyTorch", "Data Science", "Statistics", "NumPy"],
    "Data Analysis": ["Python", "Pandas", "SQL", "Excel", "Statistics", "Visualization"],
    "UI/UX Design": ["Figma", "Adobe XD", "Sketch", "Prototyping", "Wireframing", "User Research"],
    "Graphic Design": ["Photoshop", "Illustrator", "Canva", "Typography", "Branding", "Logo Design"],
    "Writing": ["Content Writing", "Copywriting", "Creative Writing", "Technical Writing", "Editing"],
    "Math": ["Statistics", "Linear Algebra", "Calculus", "Discrete Math", "Data Science"],
    "SQL": ["Database", "PostgreSQL", "MySQL", "Data Analysis", "Backend"],
    "AWS": ["Cloud", "DevOps", "Docker", "Kubernetes", "Serverless", "Deployment"],
    "Docker": ["Kubernetes", "AWS", "DevOps", "CI/CD", "Linux"],
    "Git": ["GitHub", "Version Control", "CI/CD", "Collaboration"],
    "Public Speaking": ["Communication", "Leadership", "Presentation", "Confidence"],
    "Photography": ["Lightroom", "Photoshop", "Composition", "Editing"],
    "Video Editing": ["Premiere Pro", "After Effects", "Final Cut Pro", "DaVinci Resolve"],
    "Music": ["Guitar", "Piano", "Production", "Audio Engineering"],
    "Accounting": ["Finance", "Excel", "QuickBooks", "Tax", "Bookkeeping"],
    "Marketing": ["SEO", "Social Media", "Content Marketing", "Analytics", "Copywriting"],
}

INTEREST_GRAPH = {
    "Web Development": ["JavaScript", "React", "Node.js", "TypeScript", "HTML", "CSS"],
    "Data Science": ["Python", "Machine Learning", "Statistics", "Data Analysis", "Visualization"],
    "Mobile Development": ["React Native", "Swift", "Kotlin", "Flutter", "JavaScript"],
    "Cloud Computing": ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "DevOps"],
    "Artificial Intelligence": ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"],
    "Cybersecurity": ["Networking", "Linux", "Python", "Ethical Hacking", "Encryption"],
    "Blockchain": ["Cryptography", "JavaScript", "Solidity", "Web3"],
    "Game Development": ["Unity", "Unreal Engine", "C#", "C++", "3D Modeling"],
    "IoT": ["Arduino", "Raspberry Pi", "Python", "C++", "Electronics"],
    "Sustainability": ["Environmental Science", "Energy", "Recycling", "Green Tech"],
}


def _fallback_categorize(title: str, description: str) -> tuple[str, float]:
    text = f"{title} {description}".lower()
    scores = {}
    for category, keywords in CATEGORY_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        if score > 0:
            scores[category] = score
    if not scores:
        return "Other", 0.3
    best = max(scores, key=scores.get)
    total = sum(scores.values())
    confidence = min(scores[best] / max(total, 1) + 0.3, 0.95)
    return best, round(confidence, 2)


def _fallback_suggest_tags(description: str) -> list[str]:
    text = description.lower()
    all_keywords = set()
    for keywords in CATEGORY_KEYWORDS.values():
        all_keywords.update(keywords)
    found = [kw for kw in all_keywords if kw in text]
    if len(found) >= 3:
        return found[:5]
    words = re.findall(r'\b[a-zA-Z]{3,}\b', text)
    common = Counter(words).most_common(10)
    for word, _ in common:
        if word not in found and len(found) < 5:
            found.append(word.capitalize())
    return found[:5]


def _fallback_detect_urgency(title: str, description: str) -> tuple[str, float]:
    text = f"{title} {description}".lower()
    exclamation_count = title.count("!") + description.count("!")
    caps_ratio = sum(1 for c in title if c.isupper()) / max(len(title), 1)
    for level in ["high", "medium", "low"]:
        for keyword in URGENCY_KEYWORDS[level]:
            if keyword in text:
                conf = 0.85 if level == "high" else 0.7 if level == "medium" else 0.6
                if exclamation_count > 2:
                    conf = min(conf + 0.1, 0.95)
                if caps_ratio > 0.5:
                    conf = min(conf + 0.05, 0.95)
                return level, round(conf, 2)
    if exclamation_count > 2 or caps_ratio > 0.5:
        return "high", 0.7
    return "medium", 0.5


def _fallback_rewrite(title: str, description: str) -> str:
    paragraphs = description.strip().split("\n\n")
    clean_paragraphs = [p.strip() for p in paragraphs if p.strip()]
    if len(clean_paragraphs) >= 3:
        return description
    return f"""**Problem:** {title}

**Context:** {description.strip() if clean_paragraphs else 'No additional context provided.'}

**What I need:** I'm looking for guidance or assistance with the above. Any help, resources, or suggestions would be greatly appreciated!"""


def _fallback_suggest_skills(skills: list[str], interests: list[str]) -> tuple[list[str], list[str]]:
    suggested_skills = set()
    for skill in skills:
        if skill in SKILL_GRAPH:
            for related in SKILL_GRAPH[skill]:
                if related not in skills:
                    suggested_skills.add(related)
    suggested_interests = set()
    for interest in interests:
        if interest in INTEREST_GRAPH:
            for related in INTEREST_GRAPH[interest]:
                if related not in interests and related not in skills:
                    suggested_interests.add(related)
    for skill in skills:
        for interest_name, related_skills in INTEREST_GRAPH.items():
            if skill in related_skills and interest_name not in interests:
                suggested_interests.add(interest_name)
    for interest in interests:
        for skill_name, related in SKILL_GRAPH.items():
            if interest == skill_name:
                for r in related:
                    if r not in skills:
                        suggested_skills.add(r)
    return sorted(list(suggested_skills))[:6], sorted(list(suggested_interests))[:5]


# ==================== GEMINI-POWERED FUNCTIONS ====================

def categorize(title: str, description: str) -> tuple[str, float]:
    """Categorize a help request using Gemini AI."""
    model = _get_gemini()
    if not model:
        return _fallback_categorize(title, description)

    try:
        prompt = f"""You are an AI classifier for a community help platform called Helplytics AI.
Analyze the following help request and categorize it.

Title: {title}
Description: {description}

Available categories: Programming, Data Science, Design, Writing, Math, Language, Career

Respond with ONLY a JSON object (no markdown, no code blocks):
{{"category": "Category Name", "confidence": 0.95}}

Confidence should be between 0.0 and 1.0 based on how clearly the request fits the category."""

        response = model.generate_content(prompt)
        data = _parse_json(response.text)
        category = data.get("category", "Other")
        confidence = float(data.get("confidence", 0.5))

        valid_categories = list(CATEGORY_KEYWORDS.keys()) + ["Other"]
        if category not in valid_categories:
            return _fallback_categorize(title, description)

        return category, round(min(max(confidence, 0.0), 1.0), 2)
    except Exception:
        return _fallback_categorize(title, description)


def suggest_tags(description: str) -> list[str]:
    """Suggest relevant tags using Gemini AI."""
    model = _get_gemini()
    if not model:
        return _fallback_suggest_tags(description)

    try:
        prompt = f"""You are an AI tag generator for a community help platform called Helplytics AI.
Analyze the following request description and suggest relevant tags.

Description: {description}

Rules:
- Return 3-5 concise, relevant tags
- Tags should be single words or short phrases (max 3 words)
- Tags should help categorize and search for this request
- Use lowercase for multi-word tags (e.g., "machine learning")

Respond with ONLY a JSON array of strings (no markdown, no code blocks):
{{"tags": ["tag1", "tag2", "tag3"]}}"""

        response = model.generate_content(prompt)
        data = _parse_json(response.text)
        tags = data.get("tags", [])

        if not tags or not isinstance(tags, list):
            return _fallback_suggest_tags(description)

        cleaned = []
        for tag in tags[:5]:
            tag = str(tag).strip().lower()
            if tag and len(tag) > 1:
                cleaned.append(tag)

        return cleaned if cleaned else _fallback_suggest_tags(description)
    except Exception:
        return _fallback_suggest_tags(description)


def detect_urgency(title: str, description: str) -> tuple[str, float]:
    """Detect urgency level using Gemini AI."""
    model = _get_gemini()
    if not model:
        return _fallback_detect_urgency(title, description)

    try:
        prompt = f"""You are an AI urgency analyzer for a community help platform called Helplytics AI.
Analyze the following help request and determine its urgency level.

Title: {title}
Description: {description}

Urgency levels:
- high: Time-sensitive, deadlines, emergencies, critical issues
- medium: Important but not immediately urgent, needs attention soon
- low: No rush, casual inquiry, learning/exploration

Respond with ONLY a JSON object (no markdown, no code blocks):
{{"urgency": "low|medium|high", "confidence": 0.85}}

Confidence should reflect how clearly the urgency can be determined."""

        response = model.generate_content(prompt)
        data = _parse_json(response.text)
        urgency = data.get("urgency", "medium")
        confidence = float(data.get("confidence", 0.5))

        if urgency not in ["high", "medium", "low"]:
            return _fallback_detect_urgency(title, description)

        return urgency, round(min(max(confidence, 0.0), 1.0), 2)
    except Exception:
        return _fallback_detect_urgency(title, description)


def rewrite(title: str, description: str) -> str:
    """Rewrite a help request for clarity using Gemini AI."""
    model = _get_gemini()
    if not model:
        return _fallback_rewrite(title, description)

    try:
        prompt = f"""You are an AI writing assistant for a community help platform called Helplytics AI.
Rewrite the following help request to make it clearer, more structured, and more likely to get quality help.

Original Title: {title}
Original Description: {description}

Rewrite the description following this structure:
- **Problem**: Clear statement of the issue
- **Context**: Background information
- **What I need**: Specific help being requested

Keep it concise but informative. Maintain the original intent. Do not add fictional details.
Respond with ONLY the rewritten text (no JSON, no code blocks, no extra formatting)."""

        response = model.generate_content(prompt)
        result = response.text.strip()

        if len(result) < 20:
            return _fallback_rewrite(title, description)

        return result
    except Exception:
        return _fallback_rewrite(title, description)


def suggest_skills(skills: list[str], interests: list[str]) -> tuple[list[str], list[str]]:
    """Suggest related skills and interests using Gemini AI."""
    model = _get_gemini()
    if not model:
        return _fallback_suggest_skills(skills, interests)

    try:
        skills_str = ", ".join(skills) if skills else "None listed"
        interests_str = ", ".join(interests) if interests else "None listed"

        prompt = f"""You are an AI career advisor for a community help platform called Helplytics AI.
Based on the user's existing skills and interests, suggest related skills and interests they might want to explore.

Current Skills: {skills_str}
Current Interests: {interests_str}

Rules:
- Suggest 3-6 skills that complement their existing skills
- Suggest 3-5 interests that align with their skill set
- Focus on practical, in-demand skills
- Don't suggest skills or interests they already have

Respond with ONLY a JSON object (no markdown, no code blocks):
{{"suggested_skills": ["Skill1", "Skill2"], "suggested_interests": ["Interest1", "Interest2"]}}"""

        response = model.generate_content(prompt)
        data = _parse_json(response.text)
        suggested_skills = data.get("suggested_skills", [])
        suggested_interests = data.get("suggested_interests", [])

        if not suggested_skills and not suggested_interests:
            return _fallback_suggest_skills(skills, interests)

        clean_skills = [str(s).strip() for s in suggested_skills[:6] if s]
        clean_interests = [str(i).strip() for i in suggested_interests[:5] if i]

        return clean_skills, clean_interests
    except Exception:
        return _fallback_suggest_skills(skills, interests)
