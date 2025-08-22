import { useEffect, useState } from "react";

function ArticleView({ articleId, onBack }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:7000/articles/${articleId}`)
      .then((res) => res.json())
      .then((data) => {
        setArticle(data.data && data.data[0]);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch article");
        setLoading(false);
      });
  }, [articleId]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this article?")) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:7000/articles/${articleId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      onBack();
    } catch {
      setError("Failed to delete article");
      setLoading(false);
    }
  };

  if (loading) return <p className="text-gray-400">Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!article) return <p className="text-gray-400">Article not found.</p>;

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-200">
        {article.title}
      </h2>
      <p className="text-gray-300 whitespace-pre-line">{article.article}</p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={onBack}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg text-sm"
        >
          Back
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ArticleView;
