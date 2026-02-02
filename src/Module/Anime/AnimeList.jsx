import React, { useEffect, useRef } from 'react'
import Header from './Header'
import FilterSection from './FilterSection'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAnimeList, nextPage } from '../slices/AnimeSlice'
import Pagination from '../../component/Pagination'

const AnimeList = () => {
    const dispatch = useDispatch();
    const observerRef = useRef(null);
    const { animeList, animeData, loader } = useSelector(
        (state) => state.Anime
    );

    useEffect(() => {
        const params = {
            ...animeData,
            page: animeData.page,
            limit: animeData.limit
        }
        dispatch(fetchAnimeList(params));
    }, [dispatch, animeData.page, animeData.limit, animeData]);
    // infinite scroll observer
    useEffect(() => {
        if (!animeData.hasmore || loader) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !loader) {
                    dispatch(nextPage());
                }
            },
            {
                root: null,
                rootMargin: "200px", // ✅ preload
                threshold: 0,
            }
        );

        const el = observerRef.current;
        if (el) observer.observe(el);

        return () => {
            if (el) observer.unobserve(el);
        };
    }, [animeData.hasmore, loader, dispatch]);

    console.log(animeList, "animeList");
    return (
        <div className="container bg-light h-100">
            <Header />
            <FilterSection />
            <div className="animelist pt-3 row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                {
                    loader ? <p className="text-center">Loading...</p> : animeList?.map((anime) =>
                        <div className="col" key={anime?.mal_id}>
                            <div className="card mb-3" style={{ maxWidth: "540px" }}>
                                <div className="row g-0">
                                    <div className="col-md-4">
                                        <div className="p-1 h-100">
                                            <img src={anime.images.webp.image_url} className="mw-100 h-100 rounded-1" alt={anime.title} />
                                        </div>
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="status border border-primary w-fit rounded p-1"><span>{anime?.status}</span></div>
                                            <h5>{anime?.episodes} episodes</h5>
                                            <h4>{anime?.title}</h4>
                                            <div className="ranking d-flex flex-column">
                                                <span>#{anime?.rank}</span>
                                                <strong>Ranking</strong>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
            <Pagination />

            {/* infinite scroll */}
            {/* <div ref={observerRef} style={{ height: 40 }} />
            {loader && <p className="text-center">Loading more...</p>} */}
        </div>
    )
}

export default AnimeList