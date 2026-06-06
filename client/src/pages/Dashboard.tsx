import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

interface TaskType {
  _id?: string;
  title: string;
  content: string;
  isCompleted: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const [open, setOpenModal] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskType | null>(null);

  const { register, handleSubmit, reset } = useForm<TaskType>();

  const getTasks = async () => {
    try {
      //we also have to send the cookies
      const res = await axios.get("http://localhost:8000/dashboard/", {
        withCredentials: true,
      });
      console.log(res);
      setTasks(res.data);
    } catch (error: any) {
      console.log(error);
      if (error?.response?.status === 401) {
        navigate("/signin");
        toast.error("Please login again");
      }
    }
  };

  const handleLogOut = async () => {
    try {
      const res = await axios.post(
        `http://localhost:8000/user/logout`,
        {},
        {
          withCredentials: true,
        },
      );
      navigate("/signup");
    } catch (err) {
      console.log(err);
    }
  };

  const onSubmit: SubmitHandler<TaskType> = async (data) => {
    // WE ALSO have to append the isCompleted false
    if (editingTask) {
      //update
      try {
        const res = await axios.post(
          `http://localhost:8000/dashboard/update/${editingTask._id}`,
          data,
          {
            withCredentials: true,
          },
        );
        console.log(JSON.stringify(res));
      } catch (err) {
        console.log(err);
      }
    } else {
      //create
      try {
        data = { ...data, isCompleted: false };
        //now we will send this payload
        const res = await axios.post("http://localhost:8000/dashboard/", data, {
          withCredentials: true,
        });
        console.log(res);
      } catch (error) {
        console.log(error);
      }
    }
    reset({});
    setEditingTask(null);
    setOpenModal(false);
    await getTasks();
  };

  useEffect(() => {
    getTasks();
  }, []);

  const handleEdit = async (task: TaskType) => {
    setEditingTask(task);

    reset({
      title: task.title,
      content: task.content,
      isCompleted: task.isCompleted,
    });

    setOpenModal(true);
  };

  const handleComplete = async (task: TaskType) => {
    try {
      //nnow we have to mark the task complete
      task = { ...task, isCompleted: true };
      const res = await axios.post(
        `http://localhost:8000/dashboard/update/${task._id}`,
        task,
        {
          withCredentials: true,
        },
      );
      console.log(JSON.stringify(res));
    } catch (err) {
      console.log(err);
    }
    //get the tasks again
    await getTasks();
  };

  const handleDelete = async (task: TaskType) => {
    try {
      const res = await axios.post(
        `http://localhost:8000/dashboard/delete/${task._id}`,
        task,
        { withCredentials: true },
      );
      console.log(`Res got ${res}`);
    } catch (err) {
      console.log(err);
    }
    await getTasks();
  };

  return (
    <>
      <div className="min-h-screen bg-slate-100">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Taskify
              </h1>
              <p className="text-xs text-slate-500">
                Stay productive every day
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setEditingTask(null);
                  reset({
                    title: "",
                    content: "",
                    isCompleted: false,
                  });
                  setOpenModal(true);
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 transition"
              >
                + New Task
              </button>

              <button
                onClick={handleLogOut}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>
        </header>
        {/* Main Content */}
        <main className="max-w-6xl mx-auto p-6">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-slate-800">
              Welcome Back 👋
            </h2>

            <p className="text-slate-500 mt-2">
              You currently have{" "}
              <span className="font-semibold text-indigo-600">
                {tasks.length}
              </span>{" "}
              tasks.
            </p>
          </div>
          <p className="text-slate-500 mb-8">
            Manage and track all your tasks in one place.
          </p>
          {/* Empty State */}
          <div className="bg-white rounded-xl shadow-md p-10 text-center">
            {tasks.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-lg p-16 text-center">
                <div className="text-7xl mb-4">📝</div>

                <h3 className="text-2xl font-bold text-slate-700">
                  No Tasks Yet
                </h3>

                <p className="text-slate-500 mt-3">
                  Create your first task and start organizing your day.
                </p>

                <button
                  onClick={() => setOpenModal(true)}
                  className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700"
                >
                  Create First Task
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task) => (
                  <div
                    key={task._id}
                    className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="font-bold text-lg text-slate-800">
                        {task.title}
                      </h3>
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          task.isCompleted
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {task.isCompleted ? "✓ Completed" : "⏳ Pending"}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-6 line-clamp-3">
                      {task.content}
                    </p>
                    <div className="border-t pt-4 flex justify-between items-center">
                      <p className="text-xs text-slate-400">
                        {task.createdAt
                          ? new Date(task.createdAt).toLocaleDateString()
                          : ""}
                      </p>
                      <div className="flex gap-2">
                        {!task.isCompleted && (
                          <button
                            onClick={() => handleComplete(task)}
                            className="px-3 py-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 transition"
                          >
                            ✓
                          </button>
                        )}

                        <button
                          onClick={() => handleEdit(task)}
                          className="px-3 py-2 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition"
                        >
                          ✏️
                        </button>

                        <button
                          onClick={() => handleDelete(task)}
                          className="px-3 py-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 transition"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
        {/* Modal */}
        {open && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  Create Task
                </h2>
                <button
                  onClick={() => setOpenModal(false)}
                  className="text-slate-500 hover:text-slate-700 text-xl"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Title
                  </label>
                  <input
                    type="text"
                    {...register("title")}
                    placeholder="Enter task title"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Content
                  </label>
                  <textarea
                    {...register("content")}
                    rows={4}
                    placeholder="Describe your task..."
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
                >
                  Create Task
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;
