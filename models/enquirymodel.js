import { Schema, model, models } from "mongoose";

const enquirySchema = new Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  email: {
    type: String,
    required: [true, "Email is required"]
  },
  message: {
    type: String,
    required: [true, "Message is required"]
  }
}); 

const EnquiryModel =
  models.Enquiry || model("Enquiry", enquirySchema);

export default EnquiryModel;