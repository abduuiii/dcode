import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Engineer() {
  const [isCreateThread, setIsCreateThread] = useState(false);
  const [threadQuestions, setThreadQuestions] = useState([]);
  const [questionCount, setQuestionCount] = useState(0);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project: "",
  });

  const navigate = useNavigate();

  // ✅ Add a new question
  const handleAddThreadQuestion = (e) => {
    e.preventDefault();
    const newQuestion = {
      id: Date.now(),
      title: `Question ${questionCount + 1}`,
      type: "text",
    };
    setThreadQuestions((prev) => [...prev, newQuestion]);
    setQuestionCount((prev) => prev + 1);
  };

  // ✅ Remove question by id
  const handleQuestionRemoval = (id) => {
    setThreadQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  // ✅ Handle input changes for main thread form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title: formData.title,
      description: formData.description,
      project: formData.project,
      questions: threadQuestions.map((q) => ({
        title: q.title,
        type: q.type,
      })),
    };

    console.log("🚀 Thread Payload:", payload);

    // Example: You can later send to backend
    // axios.post('/api/thread', payload).then(...)

    alert("Check console for payload!");
    setIsCreateThread(false);
  };

  return (
    <div>
      <h1 className="text-blue-500 font-black text-[30px] ml-10 mt-2">
        Engineer Dashboard
      </h1>

      <div className="flex gap-10 mt-10 ml-10">
        <button
          onClick={() => setIsCreateThread(true)}
          className="bg-blue-500 px-10 py-2 rounded-lg hover:bg-blue-600 text-white font-bold"
        >
          Create Thread
        </button>
        <button className="bg-blue-500 px-10 py-2 rounded-lg hover:bg-blue-600 text-white font-bold">
          Create Project
        </button>
        <button className="bg-blue-500 px-10 py-2 rounded-lg hover:bg-blue-600 text-white font-bold">
          Basket
        </button>
      </div>

      {isCreateThread && (
        <>
          {/* Overlay */}
          <div className="bg-black/40 fixed z-20 w-screen h-screen top-0 left-0"></div>

          {/* Thread Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-blue-50 fixed w-[50%] h-[70%] z-30 top-[15%] left-[25%] flex flex-col rounded-lg p-5 overflow-auto"
          >
            <h1 className="text-center text-[20px] font-bold text-blue-500 mb-3">
              CREATE THREAD
            </h1>

            <div className="flex flex-col gap-3">
              <div>
                <label className="font-semibold">Title:</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="border ml-2 rounded px-2"
                  required
                />
              </div>

              <div>
                <label className="font-semibold">Description:</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="border ml-2 rounded px-2"
                  required
                />
              </div>

              <div>
                <label className="font-semibold">Project:</label>
                <select
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  className="border ml-2 rounded px-2"
                  required
                >
                  <option value="">Select</option>
                  <option value="Project A">Project A</option>
                  <option value="Project B">Project B</option>
                  <option value="Project C">Project C</option>
                </select>
              </div>
            </div>

            <hr className="border-blue-500 mt-5 mb-3" />

            <button
              onClick={handleAddThreadQuestion}
              className="bg-blue-500 px-5 py-2 rounded-lg text-white self-end hover:bg-blue-600"
            >
              Add Question
            </button>

            {/* ✅ Questions Section */}
            <div className="mt-4">
              {threadQuestions.map((q, index) => (
                <div
                  key={q.id}
                  className="flex items-center gap-3 mb-2 relative"
                >
                  <label className="font-semibold">Title:</label>
                  <input
                    type="text"
                    value={q.title}
                    onChange={(e) => {
                      const newQuestions = [...threadQuestions];
                      newQuestions[index].title = e.target.value;
                      setThreadQuestions(newQuestions);
                    }}
                    className="border rounded px-2"
                  />
                  <label className="font-semibold ml-10">Type:</label>
                  <select
                    value={q.type}
                    className="border rounded px-2"
                    onChange={(e) => {
                      const newQuestions = [...threadQuestions];
                      newQuestions[index].type = e.target.value;
                      setThreadQuestions(newQuestions);
                    }}
                  >
                    <option value="text">Text</option>
                    <option value="image">Image</option>
                    <option value="video">Video</option>
                    <option value="document">Document</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => handleQuestionRemoval(q.id)}
                    className="text-red-500 hover:underline absolute right-0"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <button
              type="submit"
              className="text-center mt-10 bg-blue-500 px-5 py-2 rounded-lg text-white font-bold hover:bg-blue-600"
            >
              Submit Thread
            </button>
          </form>
        </>
      )}
    </div>
  );
}