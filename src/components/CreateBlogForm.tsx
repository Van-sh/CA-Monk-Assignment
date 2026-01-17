import { useState } from "react";

import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { blogApi } from "~/lib/api";

type CreateBlogFormProps = {
   onCancel: () => void;
   onSuccess: () => void;
};
export default function CreateBlogForm({ onCancel, onSuccess }: CreateBlogFormProps) {
   const [title, setTitle] = useState("");
   const [description, setDescription] = useState("");
   const [content, setContent] = useState("");
   const [coverImage, setCoverImage] = useState("");
   const [categories, setCategories] = useState("");

   const createBlog = blogApi.useCreateBlog();

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      const categoryArray = categories
         .split(",")
         .map((cat) => cat.trim().toUpperCase())
         .filter((cat) => cat.length > 0);

      try {
         await createBlog.mutateAsync({
            title,
            description,
            content,
            coverImage,
            category: categoryArray,
         });

         setTitle("");
         setDescription("");
         setContent("");
         setCoverImage("");
         setCategories("");
         onSuccess();
      } catch (error) {
         console.error("Failed to create blog:", error);
      }
   };

   return (
      <Card>
         <CardHeader>
            <CardTitle>Create New Blog</CardTitle>
            <CardDescription>Fill in the details to create a new blog post</CardDescription>
         </CardHeader>
         <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                     id="title"
                     value={title}
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
                     required
                  />
               </div>

               <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                     id="description"
                     value={description}
                     onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        setDescription(e.target.value)
                     }
                     required
                     rows={3}
                  />
               </div>

               <div className="space-y-2">
                  <Label htmlFor="content">Content</Label>
                  <Textarea
                     id="content"
                     value={content}
                     onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                        setContent(e.target.value)
                     }
                     required
                     rows={8}
                  />
               </div>

               <div className="space-y-2">
                  <Label htmlFor="coverImage">Cover Image URL</Label>
                  <Input
                     id="coverImage"
                     type="url"
                     value={coverImage}
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setCoverImage(e.target.value)
                     }
                     required
                  />
               </div>

               <div className="space-y-2">
                  <Label htmlFor="categories">Categories (comma-separated)</Label>
                  <Input
                     id="categories"
                     value={categories}
                     onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setCategories(e.target.value)
                     }
                     placeholder="e.g., FINANCE, TECH"
                     required
                  />
               </div>

               <div className="flex gap-2">
                  <Button type="submit" disabled={createBlog.isPending}>
                     {createBlog.isPending ? "Creating..." : "Create Blog"}
                  </Button>
                  <Button
                     type="button"
                     variant="outline"
                     onClick={onCancel}
                     disabled={createBlog.isPending}
                  >
                     Cancel
                  </Button>
               </div>

               {createBlog.isError && (
                  <p className="text-sm text-red-500">
                     Error: {createBlog.error?.message || "Failed to create blog"}
                  </p>
               )}
            </form>
         </CardContent>
      </Card>
   );
}
