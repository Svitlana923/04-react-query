import css from './App.module.css';

interface ReactPaginateProps {
pageCount = { totalPages }
pageRangeDisplayed={5}
marginPagesDisplayed={1}
onPageChange={({ selected }) => setPage(selected + 1)}
forcePage={page - 1}
containerClassName={css.pagination}
activeClassName={css.active}
nextLabel="→"
previousLabel="←"
}

export defaault function ReactPaginate(ReactPaginateProps) {
return <div>ReactPaginate</div>;
}   