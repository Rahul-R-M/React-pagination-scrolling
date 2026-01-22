import { configureStore } from "@reduxjs/toolkit";
import animereducer from "../Module/slices/AnimeSlice";

export const store = configureStore({
    reducer: {
        Anime: animereducer,
    },
});