import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
{
moduleId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Module",
required: true
},
title: {
type: String,
required: true
},
videoType: {
type: String,
enum: ["youtube", "vimeo", "s3"],
default: "youtube"
},
videoUrl: {
type: String,
required: true
},
duration: {
type: Number   // seconds
},
order: {
type: Number,
required: true
},
isPreview: {
type: Boolean,
default: false   // free preview video
}
},
{ timestamps: true }
);

export default mongoose.model("Video", videoSchema);
