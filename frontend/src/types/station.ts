/**
 * TypeScript type definitions for the application.
 */

/**
 * A UK railway station as returned by GET /api/stations
 * (mirrors backend StationResponse / uk_railways.stations).
 */
export interface Station {
	id: number
	code: string
	name: string
	latitude: number | null
	longitude: number | null
	created_at: string | null
	updated_at: string | null
}
