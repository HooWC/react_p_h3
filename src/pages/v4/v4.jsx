import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addTask,
  toggleTask,
  deleteTask,
  setFilter,
  updateUser,
} from "../../store/slice/taskSlice";
import "./v4.css";

const V4 = () => {
  const { tasks, filter, loading, user } = useSelector((state) => state.task);
  const dispatch = useDispatch();
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("low");

  // 根据 filter 过滤任务
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true; // filter = all 全部
  });

  const handleAdd = () => {
    if (!newTask.trim()) return;
    dispatch(
      addTask({
        id: Date.now(),
        title: newTask,
        completed: false,
        priority,
      })
    );
    setNewTask("");
  };

  return (
    <div className="v4">
      <h1>Redux v4 - 任务管理</h1>
      <p>
        当前用户：<strong>{user.name}</strong> ({user.age} 岁)
      </p>
      <button onClick={() => dispatch(updateUser({ name: "小红", age: 22 }))}>
        更新用户
      </button>

      <div className="add-task">
        <input
          type="text"
          placeholder="输入新任务..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">低</option>
          <option value="medium">中</option>
          <option value="high">高</option>
        </select>
        <button onClick={handleAdd}>添加任务</button>
      </div>

      <div className="filters">
        <button onClick={() => dispatch(setFilter("all"))}>全部</button>
        <button onClick={() => dispatch(setFilter("completed"))}>已完成</button>
        <button onClick={() => dispatch(setFilter("pending"))}>未完成</button>
      </div>

      {loading && <p>加载中...</p>}

      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.completed ? "done" : ""}>
            <span onClick={() => dispatch(toggleTask(task.id))}>
              {task.title} ({task.priority})
            </span>
            <button onClick={() => dispatch(deleteTask(task.id))}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default V4;