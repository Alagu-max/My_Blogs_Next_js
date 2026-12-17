import connectMongo from "@/utils/connectMongo";
import EnquiryModel from "@/models/enquirymodel";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    const enquiry = { name, email, message };

    await connectMongo();

    await EnquiryModel.create(enquiry);

    return Response.json({
      message: "Enquiry has been sent!"
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map(
        (err) => err.message
      );

      return Response.json(
        { message: errors.join(", ") },
        { status: 400 }
      );
    }

    if (error instanceof SyntaxError) {
      return Response.json(
        { message: "Invalid JSON format" },
        { status: 400 }
      );
    }

    return Response.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}