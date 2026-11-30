"""Pydantic schemas for stations."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict


class StationBase(BaseModel):
    """Fields shared by station schemas."""

    code: str
    name: str
    latitude: float | None = None
    longitude: float | None = None


class StationResponse(StationBase):
    """Station as returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime | None = None
    updated_at: datetime | None = None
