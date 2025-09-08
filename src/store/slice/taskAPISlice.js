import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// 定义一个 thunk action
export const fetchTasks = createAsyncThunk(
  'task/fetchTasks',
  async () => {
    const response = await axios.get('/api/tasks')
    return response.data  // 假设 API 返回的是任务数组
  }
)

const taskAPISlice = createSlice({
  name: 'taskAPI',
  initialState: {
    tasks: [],
    filter: "all",
    user: { name: "张三", age: 20 },
    loading: false,
    error: null
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload)
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id == action.payload);
      if (task) task.completed = !task.completed;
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false
        state.tasks = action.payload
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  }
})

export const { addTask, toggleTask, deleteTask, setFilter, updateUser } = taskAPISlice.actions

// selectors
export const selectTasks = (state) => state.taskAPI.tasks
export const selectLoading = (state) => state.taskAPI.loading
export const selectError = (state) => state.taskAPI.error

export default taskAPISlice.reducer