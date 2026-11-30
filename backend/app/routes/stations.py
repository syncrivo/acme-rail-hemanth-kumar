"""HTTP routes for stations."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.repositories.station_repository import StationRepository
from app.schemas.station import StationResponse
from app.services.station_service import StationService

router = APIRouter(prefix="/api/stations", tags=["stations"])


def get_station_service(db: AsyncSession = Depends(get_db)) -> StationService:
    """Dependency wiring the service to a repository bound to the request session."""
    return StationService(StationRepository(db))


@router.get("", response_model=list[StationResponse])
async def list_stations(
    service: StationService = Depends(get_station_service),
) -> list[StationResponse]:
    """List all stations."""
    return await service.list_stations()


@router.get("/{station_id}", response_model=StationResponse)
async def get_station(
    station_id: int,
    service: StationService = Depends(get_station_service),
) -> StationResponse:
    """Get a single station by id."""
    station = await service.get_station(station_id)
    if station is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Station not found"
        )
    return station
