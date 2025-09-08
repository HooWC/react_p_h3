import { createSlice } from '@reduxjs/toolkit'

const taskSlice = createSlice({
    name: 'task',
    initialState: {
        tasks: [
            { id: 1, title: "学习 React", completed: false, priority: "high" },
            { id: 2, title: "写 Redux 项目", completed: true, priority: "medium" },
            { id: 3, title: "看 Netflix", completed: false, priority: "low" }
        ],
        filter: "all",
        user: {name: "张三", age: 20}
    },
    reducers: {
        addTask: (state, action) => {
            state.tasks.push(action.payload)
        },
        toggleTask: (state, action) => {
            const task = state.tasks.find((t) => t.id == action.payload);
            if(task) task.completed = !task.completed;
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter((t) => t.id !== action.payload)
        },
        setFilter: (state, action) => {
            state.filter = action.payload
        },
        updateUser: (state, action) => {
            state.user = { ...state.user, ...action.payload };
        }
    }
})

export const { addTask, toggleTask, deleteTask, setFilter, updateUser } = taskSlice.actions

// 🔹 selectors（类似 Pinia 的 getters）
export const selectTasks = (state) => state.task.tasks
export const selectFilter = (state) => state.task.filter
export const selectUser = (state) => state.task.user
export const selectCompletedTasks = (state) =>
    state.task.tasks.filter((t) => t.completed)
export const selectFilteredTasks = (state) => {
    const { tasks, filter } = state.task
    if (filter === "completed") return tasks.filter((t) => t.completed)
    if (filter === "active") return tasks.filter((t) => !t.completed)
    return tasks
}

export default taskSlice.reducer
