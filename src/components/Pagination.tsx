interface PaginationProps {
  currentPage: number
  hasNextPage: boolean
  onPageChange: (page: number) => void
}

export function Pagination({
  currentPage,
  hasNextPage,
  onPageChange,
}: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Results pagination">
      <button
        type="button"
        className="pagination__button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>
      <p className="pagination__status">
        Page <span className="pagination__current">{currentPage}</span>
      </p>
      <button
        type="button"
        className="pagination__button"
        disabled={!hasNextPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  )
}
