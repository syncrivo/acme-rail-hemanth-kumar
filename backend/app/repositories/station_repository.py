"""Data access for stations."""

from collections.abc import Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.station import Station


class StationRepository:
    """Repository encapsulating database queries for stations."""

    def __init__(self, db: AsyncSession) -> None:
        self.db = db

    async def get_all(self) -> Sequence[Station]:
        """Return all stations ordered by name."""
        result = await self.db.execute(select(Station).order_by(Station.name))
        return result.scalars().all()

    async def get_by_id(self, station_id: int) -> Station | None:
        """Return a station by primary key, or None."""
        return await self.db.get(Station, station_id)
