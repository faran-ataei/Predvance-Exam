import { configureStore } from "@reduxjs/toolkit";
import lessonsReducer from "../slicers/lessons.slicer";

export const store = configureStore({
	reducer: {
		lessons: lessonsReducer,
	},
});
