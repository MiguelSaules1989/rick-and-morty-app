import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useFetch } from './hooks/useFetch';
import type { Location } from './types/location.interface';
import getRandomNumber from './utils/getRandomNumber';
import LocationInfo from './components/LocationInfo';
import Loader from './components/ui/Loader';
import ErrorMessage from './components/ui/ErrorMessage';
import ResidentCard from './components/ResidentCard';
import LocationForm from './components/LocationForm';
import Pagination from './components/ui/Pagination';
function App() {
	const [locationID, setLocationID] = useState<number>(getRandomNumber(126));
	const [currentPage, setCurrentPage] = useState(1);
	const url = `https://rickandmortyapi.com/api/location/${locationID}`;
	const {
		data: location,
		error,
		loading,
		getData: getLocation,
	} = useFetch<Location>();
	useEffect(() => {
		getLocation(url);
	}, [url, getLocation]);
	const deferredLocation = useDeferredValue(location);
	const residentsPerPage = 8;
	const totalResidents = deferredLocation?.residents.length ?? 0;
	const totalPages = Math.ceil(totalResidents / residentsPerPage);
	const paginatedResidents = deferredLocation?.residents.slice(
		(currentPage - 1) * residentsPerPage,
		currentPage * residentsPerPage,
	);
	const rederedResidents = useMemo(() => {
		if (!deferredLocation?.residents.length) {
			return (
				<ErrorMessage
					message={`La ubicación "${deferredLocation?.name}" no tiene residentes`}
				/>
			);
		}
		return paginatedResidents?.map((url) => (
			<ResidentCard key={url} url={url} />
		));
	}, [paginatedResidents, deferredLocation]);
	return (
		<main className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-8">
			<h1 className="text-4xl font-bold mb-8 text-cyan-600">Rick and Morty</h1>
			<LocationForm setLocationID={setLocationID} />
			<LocationInfo location={location} />
			{loading ? (
				<Loader message="Cargando datos..." />
			) : error ? (
				<ErrorMessage message="Error al cargar datos" />
			) : (
				<section className="flex flex-wrap place-content-center gap-6 w-full max-w-6xl mt-8">
					{rederedResidents}
				</section>
			)}
			{totalPages > 1 && (
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					setCurrentPage={setCurrentPage}
				/>
			)}
		</main>
	);
}
export default App;
