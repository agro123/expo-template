import {useState} from 'react';
//import {ViewToken} from 'react-native';
/* 
interface info {
  viewableItems: ViewToken[];
  changed: ViewToken[];
} */
export interface Pagination {
  page: number;
  rows: number;
}
const pagination = (page: number, rows: number): Pagination => ({
  page,
  rows,
});

const usePagination = (
  //maxNumbData: number,
  pageLimit: number,
  initialPage?: number,
  initialRows?: number,
) => {
  const [currentPage, setCurrentPage] = useState(initialPage || 1);
  const [numbRows, setNumbRows] = useState(initialRows || 10);

  const nextPage = (pageNumber?: number): Pagination => {
    const next = pageNumber || currentPage + 1;
    if (next > pageLimit) {
      setCurrentPage(pageLimit);
      return pagination(pageLimit, numbRows);
    }
    if (next < 1) {
      setCurrentPage(1);
      return pagination(1, numbRows);
    }
    setCurrentPage(next);
    return pagination(next, numbRows);
  };

  const previousPage = () => {
    const previous = currentPage - 1;
    if (previous === 0) {
      setCurrentPage(1);
      return pagination(1, numbRows);
    }
    setCurrentPage(previous);
    return pagination(previous, numbRows);
  };
  const modifyNumbRows = (rows: number) => {
    setNumbRows(rows);
  };

  return {
    currentPage,
    numbRows,
    nextPage,
    previousPage,
    modifyNumbRows,
  };
};

export default usePagination;
