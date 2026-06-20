import { getAllPosts, getAllTags } from "@/lib/content";
import { BlogList, BlogPageHeader } from "@/components/blog/blog-list";

export default async function BlogPage() {
  const posts = await getAllPosts();
  const tags = await getAllTags();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <BlogPageHeader />
        <BlogList posts={posts} tags={tags} />
      </div>
    </div>
  );
}
