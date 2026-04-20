import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
{
userId: {
type: mongoose.Schema.Types.ObjectId,
ref: "User",
required: true
},
plan: {
type: String,
enum: ["monthly", "yearly"],
required: true
},
price: {
type: Number
},
status: {
type: String,
enum: ["active", "expired", "cancelled"],
default: "active"
},
startDate: {
type: Date,
default: Date.now
},
endDate: {
type: Date
},
paymentId: {
type: String   // Razorpay payment id
}
},
{ timestamps: true }
);

export default mongoose.model("Subscription", subscriptionSchema);
