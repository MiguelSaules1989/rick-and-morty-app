import type { Location } from '../types/location.interface';
import Loader from './ui/Loader';
interface LocationInfoProps {
	location: Location | null;
}
export default function LocationInfo({ location }: LocationInfoProps) {
	if (!location) return <Loader message="Cargando ubicación..." />;
	return (
		<section className="bg-slate-800/80 backdrop-blur-md border border-slate-700 p-6 rounded-xl shadow-lg w-full max-w-lg">
			<h2 className="text-2xl font-semibold mb-4 text-emerald-400 text-center">
				{location.name}
			</h2>
			<ul className="space-y-2 text-slate-200 text-sm">
				<li>
					<strong>Type:</strong> {location.type}
				</li>
				<li>
					<strong>Dimension:</strong> {location.dimension}
				</li>
				<li>
					<strong>Population:</strong> {location.residents.length}
				</li>
			</ul>
		</section>
	);
}
