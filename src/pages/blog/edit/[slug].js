import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
const EditBlog = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [draggedImageIndex, setDraggedImageIndex] = useState(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token =
        sessionStorage.getItem("token") || localStorage.getItem("token");
      if (!token) {
        router.push("/intern/");
      }
    }
  }, [router]);

  useEffect(() => {
    const fetchBlogPost = async () => {
      if (!id) return;
      try {
        const { data } = await axios.get(
          `https://backend.web-austria.at/api/blogs/${id}`
        );
        setTitle(data.title);
        setContent(data.content);
        setDate(new Date(data.date).toISOString().split("T")[0]);
        setCategory(data.category);
        setImageUrls(
          data.images.map((image) => `https://backend.web-austria.at${image}`)
        );
        setMetaTitle(data.metaTitle);
        setMetaDescription(data.metaDescription);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch blog post", error);
      }
    };

    fetchBlogPost();
  }, [id]);

  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      const formData = new FormData();
      formData.append("image", file);

      try {
        const response = await fetch(
          "https://backend.web-austria.at/api/upload",
          {
            method: "POST",
            body: formData,
          }
        );
        const data = await response.json();
        const quill = this.quill;
        const range = quill.getSelection();
        quill.insertEmbed(
          range.index,
          "image",
          `https://backend.web-austria.at${data.url}`
        );
      } catch (error) {
        console.error("Error uploading image:", error);
      }
    };
  };

  const updateBlogPost = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("category", category);
    formData.append("date", date);
    formData.append("metaTitle", metaTitle);
    formData.append("metaDescription", metaDescription);

    images.forEach((image, index) => {
      formData.append(`images`, image);
    });

    for (const [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }

    try {
      const token =
        sessionStorage.getItem("token") || localStorage.getItem("token");
      const response = await axios.put(
        `https://backend.web-austria.at/api/blogs/slug/${slug}`,

        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Blogbeitrag erfolgreich aktualisiert:", response.data);
      router.push("/blog");
    } catch (error) {
      console.error("Fehler beim Aktualisieren des Blogbeitrags", error);
      console.error("Fehlerantwort:", error.response); // Log the full error response
      alert(
        "Fehler beim Aktualisieren des Blogbeitrags: " +
          (error.response?.data?.message || "Serverfehler")
      );
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("token");
    router.push("/intern/");
  };

  const handleBack = () => {
    router.push("/blog");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    updateBlogPost();
  };

  const handleDragStart = (index) => {
    setDraggedImageIndex(index);
  };

  const handleDrop = (index) => {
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
      <div className="max-w-3xl mx-auto p-6 bg-white mt-10">
        <div className="mb-6">
          <a
            href="/blog"
            className="text-black hover:underline bg-slate-100 rounded-full px-4 py-2"
          >
            ← Zurück
          </a>
        </div>
        <h1 className="text-3xl font-bold mb-6">Blogbeitrag bearbeiten</h1>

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
            Bilder
          </label>
          {imageUrls.map((url, index) => (
            <img
              key={index}
              src={url}
              alt={`Aktuelles Blogbild ${index + 1}`}
              className="mb-4 w-full h-auto object-cover rounded-lg"
            />
          ))}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) =>
              setImages(e.target.files ? Array.from(e.target.files) : [])
            }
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
          Blogbeitrag aktualisieren
        </button>
      </div>
    </form>
  );
};

export default EditBlog;
