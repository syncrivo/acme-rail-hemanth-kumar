"""Business logic for stations."""

from app.repositories.station_repository import StationRepository
from app.schemas.station import StationResponse


class StationService:
    """Service layer sitting between routes and the station repository."""

    def __init__(self, repository: StationRepository) -> None:
        self.repository = repository

    async def list_stations(self) -> list[StationResponse]:
        """Return all stations as response schemas."""
        stations = await self.repository.get_all()
        return [StationResponse.model_validate(s) for s in stations]

    async def get_station(self, station_id: int) -> StationResponse | None:
        """Return a single station, or None if it does not exist."""
        station = await self.repository.get_by_id(station_id)
        if station is None:
            return None
        return StationResponse.model_validate(station)
