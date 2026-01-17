import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { blogApi, type Blog } from "~/lib/api";
import { cn } from "~/lib/utils";

type BlogListProps = {
   onSelectBlog: (blog: Blog) => void;
   selectedBlogId: string | null;
};
export default function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
   const { data: blogs, isLoading, error } = blogApi.useBlogs();

   if (isLoading) {
      return (
         <div className="space-y-4">
            {[1, 2, 3].map((i) => (
               <Card key={i}>
                  <CardHeader>
                     <Skeleton className="mb-2 h-4 w-20" />
                     <Skeleton className="h-6 w-full" />
                  </CardHeader>
                  <CardContent>
                     <Skeleton className="mb-2 h-4 w-full" />
                     <Skeleton className="h-4 w-3/4" />
                  </CardContent>
               </Card>
            ))}
         </div>
      );
   }

   if (error) {
      return (
         <Card>
            <CardContent className="pt-6">
               <p className="text-red-500">Error loading blogs: {error.message}</p>
            </CardContent>
         </Card>
      );
   }

   if (!blogs || blogs.length === 0) {
      return (
         <Card>
            <CardContent className="pt-6">
               <p className="text-muted-foreground">No blogs found.</p>
            </CardContent>
         </Card>
      );
   }

   return (
      <div className="space-y-4">
         {blogs.map((blog) => (
            <Card
               key={blog.id}
               className={cn("cursor-pointer transition-all hover:shadow-md", {
                  "ring-primary ring-2": selectedBlogId === blog.id,
               })}
               onClick={() => onSelectBlog(blog)}
            >
               <CardHeader>
                  <div className="mb-2 flex flex-wrap gap-2">
                     {blog.category.map((cat) => (
                        <span
                           key={cat}
                           className="bg-primary/10 text-primary rounded-md px-2 py-1 text-xs"
                        >
                           {cat}
                        </span>
                     ))}
                  </div>
                  <CardTitle className="text-lg">{blog.title}</CardTitle>
               </CardHeader>
               <CardContent>
                  <CardDescription className="line-clamp-2">{blog.description}</CardDescription>
               </CardContent>
            </Card>
         ))}
      </div>
   );
}
