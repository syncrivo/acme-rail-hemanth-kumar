import './index.css'

import { HealthCheck } from './components/utility/health-check'
import { StationsPage } from './pages/stations-page'

function App() {
	return (
		<div className="min-h-screen bg-gray-50">
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
					<div>
						<img src="images/savills-logo.png" alt="Logo" className="h-12 w-auto inline-block mr-4" />
						<h1 className="text-3xl font-bold text-gray-900 inline-block align-middle">
							Tech Test - Station Viewer
						</h1>
					</div>
					<HealthCheck />
				</div>
			</header>

			<main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
				<StationsPage />
			</main>
		</div>
	)
}

export default App
