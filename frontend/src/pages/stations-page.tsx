import { StationList } from '../components/stations/station-list'
import { useStations } from '../hooks/useStations'

export function StationsPage() {
	const { stations, isLoading, error, refetch } = useStations()

	return (
		<section className="px-4 py-6 sm:px-0">
			<h2 className="text-2xl font-semibold text-gray-800 mb-4">Stations</h2>

			{isLoading && (
				<p role="status" className="text-gray-600">
					Loading stations...
				</p>
			)}

			{!isLoading && error && (
				<div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-red-700">
					<p className="font-medium">Could not load stations.</p>
					<p className="text-sm mb-3">{error.message}</p>
					<button
						type="button"
						onClick={refetch}
						className="rounded-md bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
					>
						Try again
					</button>
				</div>
			)}

			{!isLoading && !error && <StationList stations={stations} />}
		</section>
	)
}
