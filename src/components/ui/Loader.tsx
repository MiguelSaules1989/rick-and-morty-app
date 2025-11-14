interface LoaderProps {
	message: string;
}
const Loader = ({ message }: LoaderProps) => {
	return (
		<p className="text-indigo-400 animate-pulse text-lg text-center mt-8">
			{message}
		</p>
	);
};
export default Loader;
