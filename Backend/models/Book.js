import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    authors: {
        type: [String],
        required: true,
    },
    thumbnail: {
        type: String,
        required: true,
    },
});
export default mongoose.model("Book", bookSchema);