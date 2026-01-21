import React, { useEffect, useState } from "react";

export default function Forum() {
  const role = localStorage.getItem("role") || "patient";

  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    description: ""
  });

  useEffect(() => {
    fetch("/db.json")
      .then(res => res.json())
      .then(data => setPosts(data.forumPosts || []));
  }, []);

  /* ===== FILTER ===== */
  const filteredPosts = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  /* ===== ADD QUESTION ===== */
  const handleAddQuestion = () => {
    if (!newQuestion.title || !newQuestion.description) return;

    const post = {
      id: Date.now(),
      title: newQuestion.title,
      description: newQuestion.description,
      askedBy: "patient",
      author: "You",
      date: new Date().toISOString().slice(0, 10),
      answers: []
    };

    setPosts([post, ...posts]);
    setNewQuestion({ title: "", description: "" });
  };

  /* ===== ADD ANSWER ===== */
  const handleAddAnswer = (postId, text) => {
    if (!text) return;

    setPosts(posts.map(p =>
      p.id === postId
        ? {
            ...p,
            answers: [
              ...p.answers,
              {
                id: Date.now(),
                answeredBy: "practitioner",
                name: "Dr. You",
                verified: true,
                text,
                date: new Date().toISOString().slice(0, 10),
                comments: []
              }
            ]
          }
        : p
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">
          Community Forum 💬
        </h1>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full p-3 mb-6 border rounded-xl focus:ring-2 focus:ring-blue-500"
        />

        {/* ASK QUESTION (PATIENT) */}
        {role === "patient" && (
          <div className="bg-white border rounded-2xl p-6 mb-8">
            <h2 className="font-semibold text-lg mb-3">Ask a Question</h2>

            <input
              type="text"
              placeholder="Question title"
              value={newQuestion.title}
              onChange={e =>
                setNewQuestion({ ...newQuestion, title: e.target.value })
              }
              className="w-full p-2 mb-3 border rounded-lg"
            />

            <textarea
              placeholder="Describe your problem..."
              value={newQuestion.description}
              onChange={e =>
                setNewQuestion({ ...newQuestion, description: e.target.value })
              }
              className="w-full p-2 border rounded-lg"
              rows="3"
            />

            <button
              onClick={handleAddQuestion}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Post Question
            </button>
          </div>
        )}

        {/* QUESTIONS */}
        <div className="space-y-6">
          {filteredPosts.length === 0 ? (
            <p className="text-center text-gray-500">No questions found</p>
          ) : (
            filteredPosts.map(post => (
              <div
                key={post.id}
                className="bg-white border rounded-2xl p-6"
              >
                {/* QUESTION */}
                <h3 className="text-xl font-semibold">{post.title}</h3>
                <p className="text-gray-600 mt-2">{post.description}</p>

                <p className="text-sm text-gray-400 mt-2">
                  Asked by {post.author} • {post.date}
                </p>

                {/* ANSWERS */}
                <div className="mt-5 space-y-4">
                  {post.answers.map(ans => (
                    <div
                      key={ans.id}
                      className="bg-gray-50 p-4 rounded-xl border"
                    >
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-blue-700">
                          {ans.name}
                          {ans.verified && (
                            <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                              Verified
                            </span>
                          )}
                        </p>
                        <span className="text-xs text-gray-400">{ans.date}</span>
                      </div>

                      <p className="mt-2 text-gray-700">{ans.text}</p>

                      {/* COMMENTS */}
                      {ans.comments?.length > 0 && (
                        <div className="mt-3 pl-4 border-l space-y-2">
                          {ans.comments.map(c => (
                            <p
                              key={c.id}
                              className="text-sm text-gray-600"
                            >
                              <b>{c.name}:</b> {c.text}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* ADD ANSWER (PRACTITIONER) */}
                {role === "practitioner" && (
                  <AddAnswerBox onAdd={text => handleAddAnswer(post.id, text)} />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ===== INLINE ANSWER BOX ===== */
function AddAnswerBox({ onAdd }) {
  const [text, setText] = useState("");

  return (
    <div className="mt-4">
      <textarea
        placeholder="Write your answer..."
        value={text}
        onChange={e => setText(e.target.value)}
        className="w-full p-2 border rounded-lg"
        rows="2"
      />
      <button
        onClick={() => {
          onAdd(text);
          setText("");
        }}
        className="mt-2 bg-blue-600 text-white px-4 py-1 rounded-lg"
      >
        Submit Answer
      </button>
    </div>
  );
}
