function Pagination({ currentPage, totalPages, onPageChange }) {

    if (totalPages <= 1) return null; // Don't show pagination if only 1 page

    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <nav className="d-flex justify-content-center my-4">
            <ul className="pagination">
                {/* Previous Button */}
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                </li>

                {/* Page Numbers */}
                {pages.map((num) => (
                    <li
                        key={num}
                        className={`page-item ${currentPage === num ? "active" : ""}`}
                    >
                        <button className="page-link" onClick={() => onPageChange(num)}>
                            {num}
                        </button>
                    </li>
                ))}

                {/* Next Button */}
                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default Pagination;
