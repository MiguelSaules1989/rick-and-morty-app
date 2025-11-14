export interface Resident {
	id: number;
	name: string;
	status: 'Alive' | 'Dead' | 'unknown';
	species: string;
	origin: { name: string };
	image: string;
	episode: string[];
}
