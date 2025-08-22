import { useState, useEffect } from "react";

function ArticleForm({ articleId, onDone }) {
  const [title, setTitle] = useState("");
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (articleId) {
      setLoading(true);
      fetch(`http://localhost:7000/articles/${articleId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.data && data.data[0]) {
            setTitle(data.data[0].title);
            setArticle(data.data[0].article);
          }
          setLoading(false);
        })
        .catch(() => {
          setError("Failed to fetch article");
          setLoading(false);
        });
    }
  }, [articleId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const method = articleId ? "PATCH" : "POST";
    const url = articleId
      ? `http://localhost:7000/articles/${articleId}`
      : "http://localhost:7000/articles";
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, article }),
      });
      if (!res.ok) throw new Error("Failed to save article");
      onDone();
    } catch {
      setError("Failed to save article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 rounded-xl p-6 shadow space-y-4 mt-6"
    >
      <h2 className="text-xl font-semibold text-gray-200">
        {articleId ? "Edit Article" : "Create Article"}
      </h2>
      {error && <p className="text-red-500">{error}</p>}
      <div>
        <label className="block mb-1 text-gray-300">Title:</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-3 py-2 bg-gray-900 text-gray-100 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
      </div>
      <div>
        <label className="block mb-1 text-gray-300">Content:</label>
        <textarea
          value={article}
          onChange={(e) => setArticle(e.target.value)}
          required
          rows={6}
          className="w-full px-3 py-2 bg-gray-900 text-gray-100 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium"
        >
          {loading ? "Saving..." : articleId ? "Update" : "Create"}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="bg-gray-900 hover:bg-gray-800 px-4 py-2 rounded-lg text-sm border border-gray-700"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ArticleForm;
