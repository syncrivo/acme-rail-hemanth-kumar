// components/HealthCheck.tsx
import { useEffect, useState } from 'react'
import { apiFetch } from '../../services/api'

export function HealthCheck() {
	const [isHealthy, setIsHealthy] = useState<boolean | null>(null)

	useEffect(() => {
		const checkHealth = async () => {
			try {
				const res = await apiFetch('/health')
				setIsHealthy(res != null)
			} catch {
				setIsHealthy(false)
			}
		}

		checkHealth()
	}, [])

	if (isHealthy === null) {
		return <span className="text-gray-500">Checking API...</span>
	}

	return isHealthy ? (
		<span className="font-medium">API is: <span className="text-green-500">healthy!</span></span>
	) : (
		<span className="font-medium">API is: <span className="text-red-500">not responding.</span></span>
	)
}