"""Station ORM model mapped to uk_railways.stations."""

from sqlalchemy import Column, DateTime, Integer, Numeric, String, func
from sqlalchemy.orm import deferred
from sqlalchemy.types import UserDefinedType

from app.core.database import Base

try:
    from geoalchemy2 import Geography

    _location_type = Geography(geometry_type="POINT", srid=4326, spatial_index=False)
except ImportError:  # pragma: no cover - geoalchemy2 is a declared dependency

    class _GeographyPoint(UserDefinedType):
        """Minimal fallback for GEOGRAPHY(POINT, 4326) when GeoAlchemy2 is unavailable."""

        cache_ok = True

        def get_col_spec(self, **kw) -> str:
            return "GEOGRAPHY(POINT, 4326)"

    _location_type = _GeographyPoint()


class Station(Base):
    """A UK railway station (see database/init/01_init.sql)."""

    __tablename__ = "stations"
    __table_args__ = {"schema": "uk_railways"}

    id = Column(Integer, primary_key=True, autoincrement=True)
    code = Column(String(10), unique=True, nullable=False, index=True)
    name = Column(String(255), nullable=False)
    latitude = Column(Numeric(10, 8), nullable=True)
    longitude = Column(Numeric(11, 8), nullable=True)
    # Deferred: not needed for API responses, which expose latitude/longitude directly.
    location = deferred(Column(_location_type, nullable=True))
    created_at = Column(DateTime, server_default=func.current_timestamp())
    updated_at = Column(DateTime, server_default=func.current_timestamp())

    def __repr__(self) -> str:
        return f"<Station id={self.id} code={self.code!r} name={self.name!r}>"
