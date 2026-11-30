import { useCallback, useEffect, useState } from 'react'

import { getStations } from '../services/api'
import type { Station } from '../types/station'

export interface UseStationsResult {
	stations: Station[]
	isLoading: boolean
	error: Error | null
	refetch: () => void
}

/**
 * Loads the list of stations from the backend and tracks loading/error state.
 */
export function useStations(): UseStationsResult {
	const [stations, setStations] = useState<Station[]>([])
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<Error | null>(null)
	const [reloadKey, setReloadKey] = useState(0)

	useEffect(() => {
		const controller = new AbortController()

		setIsLoading(true)
		setError(null)

		getStations({ signal: controller.signal })
			.then((data) => {
				setStations(data)
				setIsLoading(false)
			})
			.catch((err: unknown) => {
				if (controller.signal.aborted) return
				setError(err instanceof Error ? err : new Error(String(err)))
				setIsLoading(false)
			})

		return () => controller.abort()
	}, [reloadKey])

	const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

	return { stations, isLoading, error, refetch }
}
