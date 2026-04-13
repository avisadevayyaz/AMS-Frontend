import { Pagination } from "react-bootstrap";

const PaginationComponent = ({
  pageNumber,
  setPageNumber,
  totalCount,
  buttonBgColor,
}) => {
  const pageCount = Math.ceil(totalCount);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 3;

    pages.push(1);

    if (pageNumber > maxVisiblePages) {
      pages.push("...");
    }

    const startPage = Math.max(2, pageNumber - 1);
    const endPage = Math.min(pageCount - 1, pageNumber + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (pageNumber < pageCount - (maxVisiblePages - 1)) {
      pages.push("...");
    }

    if (pageCount > 1) {
      pages.push(pageCount);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <>
      <div className="d-flex justify-content-center mt-5">
        <Pagination>
          <Pagination.Prev
            className={` rounded-5 ${
              buttonBgColor ? buttonBgColor : "bg-info-gradient"
            } `}
            disabled={pageNumber === 1}
            onClick={() => pageNumber > 1 && setPageNumber(pageNumber - 1)}
          />
          {pageNumbers.map((item, index) => (
            <Pagination.Item
              key={`${index + 1}-page`}
              className={` rounded-5 pagination-custom-btn ${
                buttonBgColor ? buttonBgColor : "bg-info-gradient"
              } `}
              active={item === pageNumber}
              onClick={() => item !== "..." && setPageNumber(item)}
              disabled={item === "..."}
            >
              {item}
            </Pagination.Item>
          ))}
          <Pagination.Next
            className={` rounded-5 ${
              buttonBgColor ? buttonBgColor : "bg-info-gradient"
            } `}
            disabled={pageNumber === pageCount}
            onClick={() =>
              pageNumber < pageCount && setPageNumber(pageNumber + 1)
            }
          />
        </Pagination>
      </div>

      <style>{`
        .pagination-custom-btn.active .page-link {
          background: inherit !important;
          border-color: transparent !important;
          color: white !important;
          font-weight: 600;
        }
      `}</style>
    </>
  );
};

export default PaginationComponent;
