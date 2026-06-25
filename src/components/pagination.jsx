const Pagination = ({
    totalCards,
    cardsPerPage,
    setCurrentPage,
    currentPage
}) => {
    let pages = [];

    for (let i = 1; i <= Math.ceil(totalCards / cardsPerPage); i++) {
        pages.push(i);
    }
    //to avoid decimal we use ciel i.e 27 cards/13 in 1 page = 2.1 -> 3 pages

    return (
        <div className="flex justify-center gap-2 mt-6">
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                        page === currentPage
                            ? "bg-blue-500 text-white border-blue-500"
                            : "bg-white text-gray-700 border-gray-300 hover:bg-blue-100"
                    }`}
                >
                    {page}
                </button>
            ))}
        </div>
    );
};

export default Pagination;