import BlogEditor from '@/components/admin/BlogEditor';
import { dbConnect } from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
export const dynamic = 'force-dynamic';
export default async function EditBlogPage({ params }: { params: { id: string } }) {
  await dbConnect();
  const post = await BlogPost.findById(params.id).lean<any>();
  if (!post) return <p>Not found</p>;
  return (<div><h1 className="h-display text-4xl mb-6">Edit post</h1><BlogEditor initial={post} id={params.id} /></div>);
}
