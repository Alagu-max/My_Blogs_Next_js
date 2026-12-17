import Post from "@/app/components/post";
export async function generatemetadata(params) {
  const id =params.id;
  const post=await fetch(process.env.NEXT_PUBLIC_API_URL+'\post')
  .then(res =>res.json())
}
export default function Page({ params }) {
  return <Post params={params} />;
}