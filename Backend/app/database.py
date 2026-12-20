
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# Locate the backend folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Database file location
DATABASE_URL = f"sqlite:///{(BASE_DIR / 'helpdesk.db').as_posix()}"

# Create database engine
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Create database sessions
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for database models
class Base(DeclarativeBase):
    pass

# Provide a database session when required
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
