import connectMongo from "@/utils/connectMongo";
import PostModel from "@/models/postModel";

export async function GET(req) {
const qurey=  req.nextUrl.searchParams.get("q");
  try {
    await connectMongo();
    let posts;
    if(qurey)
    {
      posts = await PostModel.find({
        $or :[
          {title : RegExp(qurey,'i')},
          {description : RegExp(qurey,'i')}
        ]
       });

    }
    else
    {
       posts = await PostModel.find({});
    }
    
    return Response.json(posts);
  } catch (error) {
    console.error("Failed to load posts", error.name);
    return Response.json({ message: "Could not load posts." }, { status: 500 });
  }
}
