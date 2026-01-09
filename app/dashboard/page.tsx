import {BlogCard} from"../components/blogCard"
import {getAllBlogs} from "../lib/blogs"
export default async function Dashboard() {
  const blogs=await getAllBlogs();
  return (
  <div>
    {blogs.map((blog)=>(
      <BlogCard 
       key={blog.id}
       title={blog.title}
       excerpt={blog.excerpt}
       date={blog.createdAt}
       slug={blog.slug}
       imageUrl={
        blog.imageURL||"https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
       }
      />
    ))}
  </div>
  )
}
