/**
 * API service for making HTTP requests to the backend.
 * 
 * This module handles API communication with the backend server.
 * 
 * TODO: Implement functions to fetch stations from the API.
 */

const API_BASE_URL = 'http://localhost:8000';

/**
 * Base fetch function with error handling
 */
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
	const url = `${API_BASE_URL}${endpoint}`;

	try {
		const response = await fetch(url, {
			...options,
			headers: {
				'Content-Type': 'application/json',
				...options?.headers,
			},
		});

		if (!response.ok) {
			throw new Error(`API Error: ${response.status} ${response.statusText}`);
		}

		return response.json();
	} catch (error) {
		console.error('API request failed:', error);
		throw error;
	}
}

// TODO: Add your API functions here
// Example:
// export async function getStations() {
//   return apiFetch<Station[]>('/api/stations');
// }

export { apiFetch };
