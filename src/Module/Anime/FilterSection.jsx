import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setOrderBy, setQus, setType } from '../slices/AnimeSlice';
import { useDebounce } from '../../hooks/useDebounce';

const FilterSection = () => {
    const dispatch = useDispatch();
    const {animeData} = useSelector((state) => state.Anime);
    
    const [search, setSearchLocal] = useState(animeData.q || "");
    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        dispatch(setQus(debouncedSearch));
    }, [debouncedSearch, dispatch]);
    return (
        <div className="filter_section d-flex gap-3">
            <select name="types" id="" className="form-select w-25" onChange={(e) => dispatch(setType(e.target.value))}>
                <option value="">Type</option>
                <option value="tv">TV</option>
                <option value="movie">Movie</option>
                <option value="ova">OVA</option>
                <option value="ona">ONA</option>
                <option value="music">Music</option>
                <option value="cm">cm</option>
                <option value="pv">pv</option>
                <option value="tv_special">TV Special</option>
            </select>
            <select name="orderBy" id="" className="form-select w-25" onChange={(e) => dispatch(setOrderBy(e.target.value))}>
                <option value="">Order By</option>
                <option value="mal_id">Mal ID</option>
                <option value="title">Title</option>
                <option value="start_date">Start Date</option>
                <option value="end_date">End Date</option>
                <option value="episodes">Episodes</option>
                <option value="score">Score</option>
                <option value="scored_by">Scored By</option>
                <option value="rank">Rank</option>
                <option value="popularity">Popularity</option>
                <option value="members">Members</option>
                <option value="favorites">Favorites</option>
            </select>
            <div className="d-flex gap-2">
                <input type="text" className="form-control" placeholder="Search..." value={search} onChange={(e) => setSearchLocal(e.target.value)} />
                {/* <button className="btn btn-primary" onClick={() => dispatch(setQus(""))}>Clear</button> */}
            </div>
        </div>
    )
}

export default FilterSection
