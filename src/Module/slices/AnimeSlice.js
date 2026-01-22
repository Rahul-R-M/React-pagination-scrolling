import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    animeList: [],
    loader: false,
    animeData: {
        page: 1,
        limit: 5,
        type:"",
        order_by:"",
        q:"",
        hasmore:true
    },
    pagination: null,
};
export const fetchAnimeList = createAsyncThunk(
    "fetchAnimeList",
    async (params) => {
        try {
            const response = await axios.get("https://api.jikan.moe/v4/anime", { params });
            return response.data;
        } catch (error) {
            console.log(error);

        }
    }
)
export const animeSlice = createSlice({
    name: "anime",
    initialState,
    reducers: {
        setPage(state, action) {
            state.animeData.page = action.payload;
        },
        setLimit(state, action) {
            state.animeData.limit = action.payload;
            state.animeData.page = 1;
        },
        setType(state, action) {
            state.animeData.type = action.payload;
            state.animeData.page = 1;
        },
        setOrderBy(state, action) {
            state.animeData.order_by = action.payload;
            state.animeData.page = 1;
        },
        setQus(state, action){
            state.animeData.q = action.payload;
            state.animeData.page =1;
        },
        //infinite loader
        nextPage(state){
            state.animeData.page +=1;
        },
        resetList(state){
            state.animeList=[];
            state.animeData.page=1;
            state.animeData.hasmore=true;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAnimeList.pending, (state) => {
                state.loader = true;
            })
            .addCase(fetchAnimeList.fulfilled, (state, action) => {
                //pagination
                state.animeList = action.payload?.data;
                state.pagination = action.payload?.pagination
                state.loader = false;

                // infinite scroll
                // state.loader = false;
                // state.animeList = [
                //     ...state.animeList,
                //     ...action.payload?.data,
                // ]
                // state.pagination = action.payload?.pagination;
                // state.animeData.hasmore = action.payload?.pagination?.has_next_page;
            })
            .addCase(fetchAnimeList.rejected, (state) => {
                state.loader = false;
            });
    }
})

export const { setPage, setLimit, setType, setOrderBy,setQus, nextPage, resetList } = animeSlice.actions;
export default animeSlice.reducer;