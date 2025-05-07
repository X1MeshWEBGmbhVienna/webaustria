import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
const CreateBlog = () => {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [images, setImages] = useState<File[]>([]);
  const [metaTitle, setMetaTitle] = useState<string>("");
  const [metaDescription, setMetaDescription] = useState<string>("");
  const [draggedImageIndex, setDraggedImageIndex] = useState<number | null>(
    null
  );
  const router = useRouter();

  // Funksioni për gjenerimin e slug-ut
  const generateSlug = (title: any) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-") // Ndërron hapësirat me '-'
      .replace(/[^\w-]+/g, ""); // Heq karakteret jo-alfanumerike
  };

  useEffect(() => {
    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!token) {
      router.push("/intern/");
    }
  }, [router]);

  const saveBlogPost = async () => {
    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!token) {
      router.push("/intern/");
      return;
    }

    const slug = generateSlug(title);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("date", date);
    formData.append("category", category);
    formData.append("metaTitle", metaTitle);
    formData.append("metaDescription", metaDescription);
    formData.append("slug", slug); // Shto slug-un
    images.forEach((image) => formData.append("images", image));

    try {
      const response = await axios.post(
        "https://backend.web-austria.at/api/createblog",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Blog post created:", response.data);
      router.push(`/blog/${slug}`); // Përdor slug-un për navigim
    } catch (error) {
      console.error("Failed to create blog post", error);
      alert("Failed to create blog post");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("token");
    router.push("/intern/");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveBlogPost();
  };

  const handleDragStart = (index: number) => {
    setDraggedImageIndex(index);
  };

  const handleDrop = (index: number) => {
    if (draggedImageIndex !== null) {
      const newImages = [...images];
      const [draggedImage] = newImages.splice(draggedImageIndex, 1);
      newImages.splice(index, 0, draggedImage);
      setImages(newImages);
      setDraggedImageIndex(null);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
        <div className="mb-6">
          <a
            href="/blog"
            className="text-black hover:underline bg-slate-100 rounded-full px-4 py-2"
          >
            ← Zurück
          </a>
        </div>
        <h1 className="text-3xl font-bold mb-6">Blogbeitrag erstellen</h1>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Titel
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Datum
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Kategorie
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>
              Wählen Sie eine Kategorie
            </option>
            <option value="Entwicklung">Entwicklung</option>
            <option value="Grafikdesign">Grafikdesign</option>
            <option value="UI / UX Design">UI / UX Design</option>
            <option value="Allgemein">Allgemein</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Inhalt
          </label>
          <ReactQuill
            value={content}
            onChange={setContent}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            theme="snow"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Bild
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setImages(e.target.files ? Array.from(e.target.files) : [])
            }
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="mt-4 flex space-x-4">
            {images.map((image, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDrop={() => handleDrop(index)}
                onDragOver={(e) => e.preventDefault()}
                className="w-32 h-32 border border-gray-300 rounded-md overflow-hidden"
              >
                <img
                  src={URL.createObjectURL(image)}
                  alt={`Selected ${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Meta Titel
          </label>
          <input
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Meta Beschreibung
          </label>
          <textarea
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-black text-white p-2 rounded-md hover:bg-black transition"
        >
          Blogbeitrag speichern
        </button>
      </div>
    </form>
  );
};

export default CreateBlog;
