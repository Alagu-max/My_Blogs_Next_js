import connectMongo from "@/utils/connectMongo";
import PostModel from "@/models/postModel";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    await connectMongo();

    const post = await PostModel.findById(id);

    if (!post) {
      return Response.json(
        { message: "Post not found" },
        { status: 404 }
      );
    }

    return Response.json(post);
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Could not load post" },
      { status: 500 }
    );
  }
}