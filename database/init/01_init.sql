-- Tech Test Database Initialization
-- This script creates the stations table and populates it with sample data

-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create schema for UK railways data
CREATE SCHEMA IF NOT EXISTS uk_railways;

-- Create stations table
CREATE TABLE IF NOT EXISTS uk_railways.stations (
    id SERIAL PRIMARY KEY,
    code VARCHAR(10) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    location GEOGRAPHY(POINT, 4326),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on station code for faster lookups
CREATE INDEX IF NOT EXISTS idx_stations_code ON uk_railways.stations(code);

-- Create index on location for spatial queries
CREATE INDEX IF NOT EXISTS idx_stations_location ON uk_railways.stations USING GIST(location);

-- Insert sample station data
INSERT INTO uk_railways.stations (code, name, latitude, longitude, location) VALUES
    ('LON', 'London Paddington', 51.5154, -0.1755, ST_SetSRID(ST_MakePoint(-0.1755, 51.5154), 4326)),
    ('MAN', 'Manchester Piccadilly', 53.4775, -2.2309, ST_SetSRID(ST_MakePoint(-2.2309, 53.4775), 4326)),
    ('BHM', 'Birmingham New Street', 52.4775, -1.8995, ST_SetSRID(ST_MakePoint(-1.8995, 52.4775), 4326)),
    ('EDI', 'Edinburgh Waverley', 55.9521, -3.1900, ST_SetSRID(ST_MakePoint(-3.1900, 55.9521), 4326)),
    ('GLA', 'Glasgow Central', 55.8580, -4.2577, ST_SetSRID(ST_MakePoint(-4.2577, 55.8580), 4326)),
    ('LDS', 'Leeds Station', 53.7957, -1.5484, ST_SetSRID(ST_MakePoint(-1.5484, 53.7957), 4326)),
    ('LIV', 'Liverpool Lime Street', 53.4078, -2.9772, ST_SetSRID(ST_MakePoint(-2.9772, 53.4078), 4326)),
    ('BRI', 'Bristol Temple Meads', 51.4490, -2.5816, ST_SetSRID(ST_MakePoint(-2.5816, 51.4490), 4326)),
    ('NCL', 'Newcastle Central', 54.9683, -1.6174, ST_SetSRID(ST_MakePoint(-1.6174, 54.9683), 4326)),
    ('NOT', 'Nottingham Station', 52.9408, -1.1468, ST_SetSRID(ST_MakePoint(-1.1468, 52.9408), 4326)),
    ('SHF', 'Sheffield Station', 53.3781, -1.4627, ST_SetSRID(ST_MakePoint(-1.4627, 53.3781), 4326)),
    ('CAR', 'Cardiff Central', 51.4755, -3.1789, ST_SetSRID(ST_MakePoint(-3.1789, 51.4755), 4326)),
    ('OXF', 'Oxford Station', 51.7534, -1.2703, ST_SetSRID(ST_MakePoint(-1.2703, 51.7534), 4326)),
    ('CAM', 'Cambridge Station', 52.1944, 0.1371, ST_SetSRID(ST_MakePoint(0.1371, 52.1944), 4326)),
    ('YRK', 'York Station', 53.9576, -1.0932, ST_SetSRID(ST_MakePoint(-1.0932, 53.9576), 4326)),
    ('BRI', 'Brighton Station', 50.8293, -0.1407, ST_SetSRID(ST_MakePoint(-0.1407, 50.8293), 4326)),
    ('SOU', 'Southampton Central', 50.9087, -1.4144, ST_SetSRID(ST_MakePoint(-1.4144, 50.9087), 4326)),
    ('REA', 'Reading Station', 51.4584, -0.9716, ST_SetSRID(ST_MakePoint(-0.9716, 51.4584), 4326)),
    ('EXE', 'Exeter St Davids', 50.7293, -3.5368, ST_SetSRID(ST_MakePoint(-3.5368, 50.7293), 4326)),
    ('PLY', 'Plymouth Station', 50.3776, -4.1436, ST_SetSRID(ST_MakePoint(-4.1436, 50.3776), 4326))
ON CONFLICT (code) DO NOTHING;

-- Create a trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_stations_updated_at
    BEFORE UPDATE ON uk_railways.stations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();