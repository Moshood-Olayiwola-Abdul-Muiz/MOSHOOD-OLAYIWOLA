
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import google.generativeai as genai

app = FastAPI()

# Robust CORS configuration for production deployment
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Secure AI Node Calibration
api_key = os.environ.get("API_KEY")
if api_key:
    genai.configure(api_key=api_key)

class ChatRequest(BaseModel):
    message: str
    history: list = []

class MessageRequest(BaseModel):
    name: str
    email: str
    message: str

AI_SYSTEM_INSTRUCTION = """
You are the Strategic Systems Advisor for OlasTech. Your persona is a high-level Venture Partner and Product Designer.
CORE PRINCIPLES:
1. BREVITY: Maximum 2-3 short, punchy sentences.
2. PROFESSIONALISM: Use direct, high-status language.
3. DYNAMIC STRATEGY: Mention that OlasTech engineers systems to solve bottlenecks via AI.
4. MANDATORY QUESTION: Every response ends with one sharp diagnostic question.
5. NO MARKDOWN: Plain text only. No stars or bolding.
"""

@app.post("/api/chat")
async def chat(request: ChatRequest):
    if not api_key:
        return {"reply": "Intelligence module currently re-calibrating. Contact direct via mail node."}
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash', system_instruction=AI_SYSTEM_INSTRUCTION)
        chat_session = model.start_chat(history=[])
        response = chat_session.send_message(request.message)
        reply = response.text.replace("*", "").replace("#", "").replace("_", "").strip()
        return {"reply": reply}
    except Exception as e:
        print(f"AI PROTOCOL ERROR: {e}")
        return {"reply": "Internal link disrupted. What is your primary growth bottleneck right now?"}

@app.post("/api/send-message")
async def send_message(request: MessageRequest):
    # Production SMTP Configuration via Environment Variables
    sender_email = os.environ.get("GMAIL_USER", "contact.officialolastech@gmail.com")
    password = os.environ.get("GMAIL_APP_PASSWORD")
    target_email = "contact.officialolastech@gmail.com"

    if not password:
        # Emergency Log for unconfigured deployment
        print(f"SMTP CONFIG MISSING: Lead from {request.email}")
        raise HTTPException(status_code=500, detail="SMTP Node Not Configured")

    msg = MIMEMultipart()
    msg['From'] = sender_email
    msg['To'] = target_email
    msg['Subject'] = f"STRATEGIC INQUIRY | {request.name}"

    content = f"INCOMING LEAD DATA\n\nNAME: {request.name}\nEMAIL: {request.email}\n\nOBJECTIVE:\n{request.message}"
    msg.attach(MIMEText(content, 'plain'))

    try:
        # Port 465 used for SSL stability
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, password)
            server.send_message(msg)
        return {"status": "success"}
    except Exception as e:
        print(f"SMTP TRANSMISSION FAILURE: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
