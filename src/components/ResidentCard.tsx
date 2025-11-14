import { useEffect } from 'react';
import { useFetch } from '../hooks/useFetch';
import type { Resident } from '../types/resident.interface';
import Loader from './ui/Loader';
import ErrorMessage from './ui/ErrorMessage';
interface ResidentCardProps {
	url: string;
}
const ResidentCard = ({ url }: ResidentCardProps) => {
	const {
		data: resident,
		error,
		loading,
		getData: getResident,
	} = useFetch<Resident>();
	useEffect(() => {
		getResident(url);
	}, [url, getResident]);
	if (loading) return <Loader message="Cargando residente..." />;
	if (error) return <ErrorMessage message="Error cargando al residente..." />;
	if (!resident) return <ErrorMessage message="Sin datos..." />;
	return (
		<article className="bg-slate-800/80 max-w-60 backdrop-blur-mb border border-slate-700 rounded-xl p-4 shadow-md hover:scale-110 duration-300 transition-transform">
			<header className="relative">
				<img
					src={resident.image}
					alt={resident.name}
					className="rounded-lg w-full"
				/>
				<span
					className={`absolute top-2 -right-2 px-2 py-1 rounded-md text-sm font-semibold uppercase tracking-wide ${
						resident.status === 'Alive'
							? 'bg-green-500'
							: resident.status === 'Dead'
							? 'bg-red-500'
							: 'bg-gray-500'
					}`}
				>
					{resident.status}
				</span>
			</header>
			<section className="mt-3">
				<h3 className="text-lg font-bold text-emerald-400 mb-1">
					{resident.name}
				</h3>
				<ul className="text-sm text-slate-300 space-y-1">
					<li className="flex gap-3 px-3 py-2 bg-cyan-700/60 rounded-md">
						<strong>Specie:</strong>{' '}
						<span className=" text-gray-400 font-semibold">
							{resident.species}
						</span>
					</li>
					<li className="flex gap-3 px-3 py-2  bg-cyan-700/60 rounded-md">
						<strong>Origin:</strong>{' '}
						<span className=" text-gray-400 font-semibold">
							{resident.origin.name}
						</span>
					</li>
					<li className="flex gap-3 px-3 py-2  bg-cyan-700/60 rounded-md">
						<strong>Episodes:</strong>{' '}
						<span className=" text-gray-400 font-semibold">
							{resident.episode.length}
						</span>
					</li>
				</ul>
			</section>
		</article>
	);
};
export default ResidentCard;
