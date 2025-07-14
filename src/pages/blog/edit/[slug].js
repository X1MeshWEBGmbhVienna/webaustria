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
  const [excerpt, setExcerpt] = useState("");
  const [imageUrls, setImageUrls] = useState([]);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);
  const [quotes, setQuotes] = useState([{ quote_text: "", author: "" }]);
  const [draggedImageIndex, setDraggedImageIndex] = useState(null);
  const router = useRouter();
  const { slug } = router.query;

  const BASE_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

  useEffect(() => {
    const token =
      sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!token) router.push("/intern/");
  }, [router]);

  useEffect(() => {
    if (!slug) return;
    axios
      .get(`${BASE_URL}/api/blogs/${slug}`)
      .then(({ data }) => {
        setTitle(data.title);
        setContent(data.content);
        setExcerpt(data.excerpt);
        setDate(new Date(data.date).toISOString().split("T")[0]);
        setCategory(data.category);
        setImageUrls(data.images.map((img) => `${BASE_URL}${img}`));
        setMetaTitle(data.metaTitle);
        setMetaDescription(data.metaDescription);
        setFaqs(data.faqs || []);
        setQuotes(data.quotes || []);
      })
      .catch((err) => console.error("Failed to fetch blog post:", err));
  }, [slug]);

  const handleFaqChange = (index, field, value) => {
    const updatedFaqs = [...faqs];
    updatedFaqs[index][field] = value;
    setFaqs(updatedFaqs);
  };

  const addFaq = () => setFaqs([...faqs, { question: "", answer: "" }]);
  const removeFaq = (index) => setFaqs(faqs.filter((_, i) => i !== index));

  const handleQuoteChange = (index, field, value) => {
    const updatedQuotes = [...quotes];
    updatedQuotes[index][field] = value;
    setQuotes(updatedQuotes);
  };

  const addQuote = () => setQuotes([...quotes, { quote_text: "", author: "" }]);
  const removeQuote = (index) =>
    setQuotes(quotes.filter((_, i) => i !== index));

  const updateBlogPost = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);

    formData.append("category", category);
    formData.append("date", date);
    formData.append("metaTitle", metaTitle);
    formData.append("metaDescription", metaDescription);
    formData.append("faqs", JSON.stringify(faqs));
    formData.append("quotes", JSON.stringify(quotes));
    images.forEach((img) => formData.append("images", img));

    try {
      const token =
        sessionStorage.getItem("token") || localStorage.getItem("token");
      await axios.put(`${BASE_URL}/api/blogs/${slug}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      router.push("/blog");
    } catch (err) {
      console.error("Error updating blog:", err);
      alert(
        "Fehler beim Aktualisieren: " + (err.response?.data?.message || "")
      );
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    updateBlogPost();
  };

  const handleDragStart = (index) => setDraggedImageIndex(index);

  const handleDrop = (index) => {
    if (draggedImageIndex !== null) {
      const reordered = [...images];
      const [moved] = reordered.splice(draggedImageIndex, 1);
      reordered.splice(index, 0, moved);
      setImages(reordered);
      setDraggedImageIndex(null);
    }
  };

  return (
    <form onSubmit={onSubmit} className="max-w-3xl mx-auto p-6 mt-10 bg-white">
      <h1 className="text-3xl font-bold mb-6">Blogbeitrag bearbeiten</h1>

      <label className="block mb-2">Titel</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full mb-4 p-2 border rounded"
      />
      <label className="block mt-4 mb-1">Excerpt (Kurzbeschreibung)</label>
      <ReactQuill value={excerpt} onChange={setExcerpt} className="mb-4" />

      <label className="block mb-2">Datum</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
        className="w-full mb-4 p-2 border rounded"
      />

      <label className="block mb-2">Kategorie</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className="w-full mb-4 p-2 border rounded"
      >
        <option value="">Wählen...</option>
        <option value="Entwicklung">Entwicklung</option>
        <option value="Grafikdesign">Grafikdesign</option>
        <option value="UI / UX Design">UI / UX Design</option>
        <option value="Allgemein">Allgemein</option>
      </select>

      <label className="block mb-2">Inhalt</label>
      <ReactQuill value={content} onChange={setContent} className="mb-6" />

      <label className="block mb-2">FAQs</label>
      {faqs.map((faq, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <input
            placeholder="Frage"
            required
            value={faq.question}
            onChange={(e) => handleFaqChange(i, "question", e.target.value)}
            className="w-1/2 p-2 border rounded"
          />
          <input
            placeholder="Antwort"
            required
            value={faq.answer}
            onChange={(e) => handleFaqChange(i, "answer", e.target.value)}
            className="w-1/2 p-2 border rounded"
          />
          <button
            type="button"
            onClick={() => removeFaq(i)}
            className="text-red-500"
          >
            X
          </button>
        </div>
      ))}
      <button type="button" onClick={addFaq} className="text-blue-500 mb-4">
        + FAQ hinzufügen
      </button>

      <label className="block mb-2">Zitate</label>
      {quotes.map((q, i) => (
        <div key={i} className="flex gap-2 mb-2">
          <input
            placeholder="Zitat"
            required
            value={q.quote_text}
            onChange={(e) => handleQuoteChange(i, "quote_text", e.target.value)}
            className="w-1/2 p-2 border rounded"
          />
          <input
            placeholder="Autor"
            value={q.author}
            required
            onChange={(e) => handleQuoteChange(i, "author", e.target.value)}
            className="w-1/2 p-2 border rounded"
          />
          <button
            type="button"
            onClick={() => removeQuote(i)}
            className="text-red-500"
          >
            X
          </button>
        </div>
      ))}
      <button type="button" onClick={addQuote} className="text-blue-500 mb-4">
        + Zitat hinzufügen
      </button>

      <label className="block mb-2">Meta Titel</label>
      <input
        value={metaTitle}
        onChange={(e) => setMetaTitle(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />

      <label className="block mb-2">Meta Beschreibung</label>
      <textarea
        value={metaDescription}
        onChange={(e) => setMetaDescription(e.target.value)}
        className="w-full mb-6 p-2 border rounded"
      ></textarea>

      <input
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => setImages(Array.from(e.target.files))}
        className="mb-4"
      />
      <div className="flex flex-wrap gap-4 mb-4">
        {images.map((file, i) => (
          <img
            key={i}
            src={URL.createObjectURL(file)}
            alt="Preview"
            className="w-32 h-32 object-cover rounded"
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mb-6">
        {imageUrls.map((url, i) => (
          <img
            key={i}
            src={url}
            alt="Uploaded"
            className="w-32 h-32 object-cover rounded"
          />
        ))}
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
      >
        Blogbeitrag aktualisieren
      </button>
    </form>
  );
};

export default EditBlog;
