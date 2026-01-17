import { DateTime } from "luxon";

import { Card, CardContent } from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { blogApi } from "~/lib/api";

type BlogDetailProps = {
   blogId: string | null;
};
export default function BlogDetail({ blogId }: BlogDetailProps) {
   const { data: blog, isLoading, error } = blogApi.useBlog(blogId);

   if (!blogId) {
      return (
         <Card>
            <CardContent className="pt-6">
               <p className="text-muted-foreground text-center">Select a blog to view details</p>
            </CardContent>
         </Card>
      );
   }

   if (isLoading) {
      return (
         <Card>
            <CardContent className="pt-6">
               <Skeleton className="mb-4 h-64 w-full" />
               <Skeleton className="mb-2 h-8 w-3/4" />
               <div className="mb-4 flex gap-2">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-20" />
               </div>
               <Skeleton className="mb-2 h-4 w-full" />
               <Skeleton className="mb-2 h-4 w-full" />
               <Skeleton className="h-4 w-3/4" />
            </CardContent>
         </Card>
      );
   }

   if (error) {
      return (
         <Card>
            <CardContent className="pt-6">
               <p className="text-red-500">Error loading blog: {error.message}</p>
            </CardContent>
         </Card>
      );
   }

   if (!blog) {
      return (
         <Card>
            <CardContent className="pt-6">
               <p className="text-muted-foreground">Blog not found.</p>
            </CardContent>
         </Card>
      );
   }

   const formattedDate = DateTime.fromISO(blog.date).toLocaleString(DateTime.DATE_FULL);

   return (
      <Card>
         <CardContent className="pt-6">
            <img
               src={blog.coverImage}
               alt={blog.title}
               className="mb-6 h-64 w-full rounded-lg object-cover"
            />
            <div className="mb-4 flex flex-wrap gap-2">
               {blog.category.map((cat: string) => (
                  <span
                     key={cat}
                     className="bg-primary/10 text-primary rounded-md px-2 py-1 text-xs"
                  >
                     {cat}
                  </span>
               ))}
            </div>
            <h1 className="mb-2 text-3xl font-bold">{blog.title}</h1>
            <p className="text-muted-foreground mb-6 text-sm">{formattedDate}</p>
            <div className="prose max-w-none">
               <p className="text-muted-foreground mb-4">{blog.description}</p>
               <div className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {blog.content}
               </div>
            </div>
         </CardContent>
      </Card>
   );
}
