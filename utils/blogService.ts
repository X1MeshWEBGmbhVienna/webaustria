import axios, { AxiosError } from "axios";

const API_URL = "https://backend.web-austria.at/api/blogs"; // Change to your actual API URL

// Define the types for blog data
interface Blog {
  id: string; // Adjust based on your API response
  title: string;
  content: string;
}

// Define the type for error response
interface ErrorResponse {
  message: string;
}

// Function to get all blog posts
export const getBlogs = async (): Promise<Blog[]> => {
  try {
    const response = await axios.get<Blog[]>(API_URL);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>; // Type assertion
    throw axiosError.response?.data?.message || "Failed to fetch blogs";
  }
};

// Function to get a single blog post by ID
export const getBlogById = async (id: string): Promise<Blog> => {
  try {
    const response = await axios.get<Blog>(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>; // Type assertion
    throw axiosError.response?.data?.message || "Failed to fetch blog";
  }
};

// Function to create a new blog post
export const createBlog = async (
  blogData: { title: string; content: string },
  userId: string // Accept userId
): Promise<Blog> => {
  try {
    const response = await axios.post<Blog>(
      API_URL,
      { ...blogData, userId },
      {
        // Include userId in the data sent
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // Include token for authentication
        },
      }
    );
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>; // Type assertion
    throw axiosError.response?.data?.message || "Failed to create blog";
  }
};

// Function to update an existing blog post
export const updateBlog = async (id: string, blogData: Blog): Promise<Blog> => {
  try {
    const response = await axios.put<Blog>(`${API_URL}/${id}`, blogData, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`, // Include token for authentication
      },
    });
    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>; // Type assertion
    throw axiosError.response?.data?.message || "Failed to update blog";
  }
};

// Function to delete a blog post
export const deleteBlog = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${API_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`, // Include token for authentication
      },
    });
  } catch (error) {
    const axiosError = error as AxiosError<ErrorResponse>; // Type assertion
    throw axiosError.response?.data?.message || "Failed to delete blog";
  }
};
