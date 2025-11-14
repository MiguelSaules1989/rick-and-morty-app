import { useRef } from 'react';
interface LocationFormProps {
	setLocationID: (value: number) => void;
}
const LocationForm = ({ setLocationID }: LocationFormProps) => {
	const inputId = useRef<HTMLInputElement>(null);
	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (inputId.current?.value) {
			setLocationID(Number(inputId.current.value.trim()));
		}
	};
	return (
		<form
			onSubmit={handleSubmit}
			className="flex justify-center gap-2 w-65 mb-6"
		>
			<input
				ref={inputId}
				type="number"
				min={1}
				max={126}
				placeholder="Enter location ID"
				className="w-full px-4 py-2 rounded-l-md text-cyan-400 focus:ring-2 focus:ring-green-400  border-cyan-600 border-2 placeholder-cyan-400"
			/>
			<button
				type="submit"
				className="bg-cyan-800 hover:bg-green-700 px-4 py-2 rounded-r-md font-semibold transition-colors"
			>
				Search
			</button>
		</form>
	);
};
export default LocationForm;
