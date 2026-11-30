import type { Station } from '../../types/station'
import { StationCard } from './station-card'

interface StationListProps {
	stations: Station[]
}

export function StationList({ stations }: StationListProps) {
	if (stations.length === 0) {
		return <p className="text-gray-600">No stations found.</p>
	}

	return (
		<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{stations.map((station) => (
				<StationCard key={station.id} station={station} />
			))}
		</ul>
	)
}
