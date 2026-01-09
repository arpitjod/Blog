import {prisma} from "../../lib/prisma"
import {notFound} from "next/navigation"
interface blog{
  params: {
    slug: string;
  };
}
export default async function BlogPage({params}:blog){
  const { slug } = await params;
    const  blog=await prisma.blog.findFirst({
        where:{
            slug,
            published:true
        },
    })
    if(!blog){
        notFound();
    }
    return(
        <div>
            <h1 className="text-3xl font-bold">{blog.title}</h1>
            <div className="">
                {blog.content}
            </div>
        </div>
    )
}