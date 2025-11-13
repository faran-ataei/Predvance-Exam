import { createSlice } from "@reduxjs/toolkit";
import { set } from "mongoose";

const initialState = {
  lessons: [],
  lessonForBuy: [],
};

const lessonsSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {
    setLessons(state, action) {
      state.lessons = action.payload;
    },
    setLessonForBuy(state, action) {
      state.lessonForBuy.push(action.payload);
    },
	deleteLessonForBuy(state, action) {
		state.lessonForBuy = state.lessonForBuy.filter(
			(lesson) => lesson._id !== action.payload
		);
	}
  },
});

export const { setLessons, setLessonForBuy, deleteLessonForBuy } = lessonsSlice.actions;
export default lessonsSlice.reducer;
