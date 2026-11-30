import type { Station } from '../../types/station'

function formatCoordinate(value: number | null): string {
	return value === null ? '—' : value.toFixed(4)
}

interface StationCardProps {
	station: Station
}

export function StationCard({ station }: StationCardProps) {
	return (
		<li className="bg-white rounded-lg shadow p-4 flex items-start gap-4">
			<span className="inline-flex items-center justify-center rounded-md bg-blue-100 text-blue-800 font-mono font-semibold px-2 py-1 min-w-14">
				{station.code}
			</span>
			<div>
				<h3 className="text-lg font-medium text-gray-900">{station.name}</h3>
				<p className="text-sm text-gray-500">
					Lat {formatCoordinate(station.latitude)}, Lon {formatCoordinate(station.longitude)}
				</p>
			</div>
		</li>
	)
}
