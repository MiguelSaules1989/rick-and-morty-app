interface PaginationProps {
	currentPage: number;
	totalPages: number;
	setCurrentPage: (page: number) => void;
}
const Pagination = ({
	currentPage,
	totalPages,
	setCurrentPage,
}: PaginationProps) => {
	const onHandlePrev = (): void => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};
	const onHandleNext = (): void => {
		setCurrentPage(currentPage + 1);
	};
	return (
		<nav>
			<button
				onClick={onHandlePrev}
				className="px-4 py-2 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors cursor-pointer"
			>
				Prev
			</button>
			<span>
				Page {currentPage} of {totalPages}
			</span>
			<button
				onClick={onHandleNext}
				className="px-4 py-2 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors cursor-pointer"
			>
				Next
			</button>
		</nav>
	);
};
export default Pagination;
