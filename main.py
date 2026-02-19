
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

app = FastAPI()

class MessagePayload(BaseModel):
    from_email: str
    body: str

@app.post("/api/send-message")
async def send_message(payload: MessagePayload):
    # Required Environment Variables: 
    # GMAIL_USER (contact.officialolastech@gmail.com)
    # GMAIL_APP_PASSWORD (Your Google App Password)
    
    sender_email = os.getenv("GMAIL_USER")
    password = os.getenv("GMAIL_APP_PASSWORD")
    target_email = "contact.officialolastech@gmail.com"

    if not sender_email or not password:
        # For development/demo if keys missing, we still want to log it
        print(f"Keys missing. Would have sent email from {payload.from_email}: {payload.body}")
        return {"status": "success", "message": "Logged locally (Check server logs)."}

    msg = MIMEMultipart()
    msg['From'] = sender_email
    msg['To'] = target_email
    msg['Subject'] = f"STRATEGIC_LEAD_ACQUISITION | {payload.from_email}"
    
    content = f"INCOMING LEAD DATA\n\nSENDER: {payload.from_email}\n\nCONTENT:\n{payload.body}"
    msg.attach(MIMEText(content, 'plain'))

    try:
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, password)
            server.send_message(msg)
        return {"status": "success", "message": "Notification dispatched to global HQ."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
