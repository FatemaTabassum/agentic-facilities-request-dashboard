from datetime import datetime

from pydantic import BaseModel


class RequestCreate(BaseModel):
    description: str
    urgency: str  # "low", "medium", "urgent"


class RequestResponse(BaseModel):
    id: int
    description: str
    urgency: str
    category: str
    assigned_unit: str
    priority: str
    reason: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
