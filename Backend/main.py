
from fastapi import FastAPI

from app.database import engine, Base

from app.models.user import User
from app.models.ticket import Ticket

from app.routes.users import router as user_router
from app.routes.tickets import router as ticket_router


# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# Register user routes
app.include_router(user_router)

# Create ticket routes 
app.include_router(ticket_router)

@app.get("/")
def home():
    return {"message": "IT Helpdesk API is running"}
