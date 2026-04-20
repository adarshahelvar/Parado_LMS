import mongoose from "mongoose";

const watchHistorySchema = new mongoose.Schema(
{
userId: {
type: mongoose.Schema.Types.ObjectId,
ref: "User",
required: true
},
videoId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Video",
required: true
},
progress: {
type: Number,   // seconds watched
default: 0
},
completed: {
type: Boolean,
default: false
},
lastWatchedAt: {
type: Date,
default: Date.now
}
},
{ timestamps: true }
);

export default mongoose.model("WatchHistory", watchHistorySchema);
