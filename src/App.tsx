import { useState } from "react";

import BlogDetail from "~/components/BlogDetail";
import BlogList from "~/components/BlogList";
import CreateBlogForm from "~/components/CreateBlogForm";
import { Button } from "~/components/ui/button";
import type { Blog } from "~/lib/api";

function App() {
   const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
   const [showCreateForm, setShowCreateForm] = useState(false);

   const handleSelectBlog = (blog: Blog) => {
      setSelectedBlogId(blog.id);
      setShowCreateForm(false);
   };

   const handleOpenCreateForm = () => {
      setShowCreateForm(true);
      setSelectedBlogId(null);
   };

   const handleCloseCreateForm = () => {
      setShowCreateForm(false);
   };

   const handleCreateSuccess = () => {
      setShowCreateForm(false);
   };

   return (
      <div className="bg-background min-h-screen">
         <div className="container mx-auto p-4 md:p-6 lg:p-8">
            <h1 className="mb-8 text-center text-4xl font-bold">CA Monk Blog</h1>

            <div className="grid grid-cols-[350px_1fr] gap-6">
               <div className="space-y-4">
                  <Button
                     onClick={showCreateForm ? handleCloseCreateForm : handleOpenCreateForm}
                     className="mb-4 w-full"
                  >
                     {showCreateForm ? "Cancel New Blog" : "Create New Blog"}
                  </Button>
                  <div className="max-h-[calc(100vh-200px)] overflow-y-auto p-1">
                     <BlogList onSelectBlog={handleSelectBlog} selectedBlogId={selectedBlogId} />
                  </div>
               </div>

               <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                  {showCreateForm ? (
                     <CreateBlogForm
                        onCancel={handleCloseCreateForm}
                        onSuccess={handleCreateSuccess}
                     />
                  ) : (
                     <BlogDetail blogId={selectedBlogId} />
                  )}
               </div>
            </div>
         </div>
      </div>
   );
}

export default App;
