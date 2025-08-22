import { useState } from "react";
import ArticleList from "./components/ArticleList";
import ArticleForm from "./components/ArticleForm";
import ArticleView from "./components/ArticleView";
import "./App.css";

function App() {
  const [view, setView] = useState("list");
  const [selectedId, setSelectedId] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => setRefresh((r) => !r);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-3xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-200">
          Article Manager
        </h1>

        {view === "list" && (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setView("create")}
                className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm font-medium shadow"
              >
                ➕ Create New Article
              </button>
            </div>
            <ArticleList
              onView={(id) => {
                setSelectedId(id);
                setView("view");
              }}
              onEdit={(id) => {
                setSelectedId(id);
                setView("edit");
              }}
              refresh={refresh}
            />
          </>
        )}
        {view === "create" && (
          <ArticleForm
            onDone={() => {
              setView("list");
              triggerRefresh();
            }}
          />
        )}
        {view === "edit" && (
          <ArticleForm
            articleId={selectedId}
            onDone={() => {
              setView("list");
              triggerRefresh();
            }}
          />
        )}
        {view === "view" && (
          <ArticleView
            articleId={selectedId}
            onBack={() => setView("list")}
            onDelete={() => {
              setView("list");
              triggerRefresh();
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
