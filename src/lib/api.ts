import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { DateTime } from "luxon";

// Ideally you would place this in a .env file but for the assignment this is hardcoded
const API_BASE_URL = "http://localhost:3001";

const apiClient = axios.create({
   baseURL: `${API_BASE_URL}/blogs`,
   headers: {
      "Content-Type": "application/json",
   },
});

export type Blog = {
   id: string;
   title: string;
   category: string[];
   description: string;
   date: string;
   coverImage: string;
   content: string;
};

export const blogApi = {
   useBlogs() {
      return useQuery({
         queryKey: ["blogs"],
         queryFn: blogApi.getAll,
      });
   },
   async getAll() {
      const response = await apiClient.get<Blog[]>("/");
      return response.data;
   },

   useBlog(id: string | null) {
      return useQuery({
         queryKey: ["blog", id],
         queryFn: () => blogApi.getById(id!),
         enabled: !!id,
      });
   },
   async getById(id: string) {
      const response = await apiClient.get<Blog>(`/${id}`);
      return response.data;
   },

   useCreateBlog() {
      const queryClient = useQueryClient();

      return useMutation({
         mutationFn: (blog: Omit<Blog, "id" | "date">) => blogApi.create(blog),
         onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] });
         },
      });
   },
   async create(blog: Omit<Blog, "id" | "date">) {
      const response = await apiClient.post<Blog>("/", {
         ...blog,
         date: DateTime.now().toISO(),
      });
      return response.data;
   },
};
