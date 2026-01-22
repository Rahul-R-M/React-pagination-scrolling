import { useDispatch, useSelector } from "react-redux";
import { setLimit, setPage } from "../Module/slices/AnimeSlice";

const Pagination = () => {
    const dispatch = useDispatch();
    const { pagination, animeData } = useSelector((state) => state.Anime);

    if (!pagination) return null;

    const { current_page, last_visible_page, has_next_page } = pagination;

    const startPage = Math.max(1, current_page - 2);
    const endPage = Math.min(last_visible_page, startPage + 4);
    console.log(animeData,"animeData")
    return (
        <div className="d-flex justify-content-center align-items-center">
            <select
                value={animeData.limit}
                onChange={(e) => dispatch(setLimit(Number(e.target.value)))}
                className="form-select w-25"
            >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
            </select>

            <div className="d-flex gap-2 p-2">
                <button
                    disabled={current_page === 1}
                    onClick={() => dispatch(setPage(current_page - 1))}
                >
                    Prev
                </button>

                {startPage > 1 && (
                    <>
                        <button onClick={() => dispatch(setPage(1))}>1</button>
                        <span>...</span>
                    </>
                )}

                {Array.from(
                    { length: endPage - startPage + 1 },
                    (_, i) => startPage + i
                ).map((page) => (
                    <button
                        key={page}
                        onClick={() => dispatch(setPage(page))}
                        style={{
                            fontWeight: page === current_page ? "bold" : "normal",
                        }}
                    >
                        {page}
                    </button>
                ))}

                {endPage < last_visible_page && (
                    <>
                        <span>...</span>
                        <button onClick={() => dispatch(setPage(last_visible_page))}>
                            {last_visible_page}
                        </button>
                    </>
                )}

                <button
                    disabled={!has_next_page}
                    onClick={() => dispatch(setPage(current_page + 1))}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Pagination;
