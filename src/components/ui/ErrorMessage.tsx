interface ErrorMessageProps {
	message: string;
}
const ErrorMessage = ({ message }: ErrorMessageProps) => {
	return (
		<p className="text-red-400 text-center font-semibold mt-8">:x: {message}</p>
	);
};
export default ErrorMessage;
