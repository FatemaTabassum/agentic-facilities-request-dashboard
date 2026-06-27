from typing import List

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from backend import models
from backend.agent_service import classify_request
from backend.database import engine, get_db
from backend.schemas import RequestCreate, RequestResponse

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Facilities Request Dashboard")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Facilities Request Dashboard API is running"}
