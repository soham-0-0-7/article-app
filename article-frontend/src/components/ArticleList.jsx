import { useEffect, useState } from "react";

function ArticleList({ onView, onEdit }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:7000/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch articles");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-400">Loading articles...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow">
      <h2 className="text-xl font-semibold mb-4 text-gray-200">All Articles</h2>
      {articles.length === 0 ? (
        <p className="text-gray-400">No articles found.</p>
      ) : (
        <ul className="space-y-3">
          {articles.map((article) => (
            <li
              key={article.id}
              className="bg-gray-900 p-4 rounded-lg flex justify-between items-center hover:bg-gray-700 transition"
            >
              <span className="font-medium text-gray-100">{article.title}</span>
              <div className="space-x-2">
                <button
                  onClick={() => onView(article.id)}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-md text-sm"
                >
                  View
                </button>
                <button
                  onClick={() => onEdit(article.id)}
                  className="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded-md text-sm"
                >
                  Edit
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ArticleList;
