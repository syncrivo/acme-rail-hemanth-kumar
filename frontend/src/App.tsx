import './index.css'

import { HealthCheck } from './components/utility/health-check'

function App() {
	return (
		<div className="min-h-screen bg-gray-50">
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
					<img src="images/savills-logo.png" alt="Logo" className="h-12 w-auto inline-block mr-4" />
					<h1 className="text-3xl font-bold text-gray-900 inline-block align-middle">
						Tech Test - Station Viewer
					</h1>
				</div>
			</header>

			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<div className="px-4 py-6 sm:px-0">
					<div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
						<div className="text-center">
							<h2 className="text-2xl font-semibold text-gray-700 mb-4">
								Welcome to the Tech Test!
							</h2>
							<p className="text-gray-600 mb-2">
								Your task: Build a stations page that fetches data from the backend API
							</p>
							<p className="text-sm text-gray-500">
								Start by creating components, hooks, and services to display station data
							</p>
							<p className='mt-4'>
								<HealthCheck />
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
	)
}

export default App
