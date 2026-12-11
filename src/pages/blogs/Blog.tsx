import { posts } from "@/data/posts"
import BlogPostList from "./BlogPostList"
function Blog() {
  return (
    <div className="container mx-auto">
      <h1 className="mt-8 text-center text-2xl font-bold md:text-left">
        Latest Blog Post
      </h1>
      <BlogPostList posts={posts} />
    </div>
  )
}

export default Blog
