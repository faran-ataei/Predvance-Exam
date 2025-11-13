import mongoose from "mongoose";

const LessonsSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	description: {
		type: String,
		required: true,
	},
	type: {
		type: String,
		required: true,
	},
	image: {
		type: String,
		required: true,
	},
	price: {
		type: Number,
		required: true,		
	},
});

const Lessons = mongoose.models.Lessons || mongoose.model("Lessons", LessonsSchema);
export default Lessons;