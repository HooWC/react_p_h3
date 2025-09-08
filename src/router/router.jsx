import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import V4 from '../pages/v4/v4'

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { path: '/', element: <V4 /> }
        ]
    }
])

export default router