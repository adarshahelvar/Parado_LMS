import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
{
title: {
type: String,
required: true,
trim: true
},
description: {
type: String
},
category: {
type: String,
enum: ["FI", "MM", "SD", "PROJECTS", "INTERVIEW"],
required: true
},
thumbnail: {
type: String
},
isPublished: {
type: Boolean,
default: false
},
createdBy: {
type: mongoose.Schema.Types.ObjectId,
ref: "User"
}
},
{ timestamps: true }
);

export default mongoose.model("Course", courseSchema);
