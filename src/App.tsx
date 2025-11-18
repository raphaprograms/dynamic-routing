import { Routes, Route} from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage';
import BlogPostPage from './pages/BlogPostPage';
import NavBar from './components/NavBar';
import blurbs from './library/posts';
import { useState } from 'react';
import BlogDetailsPage from './pages/BlogDetailsPage';
import LogInPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

function App() {
  const [blogs, setBlogs] = useState(blurbs)
  return (
    <>
      <h1>Dynamic Routing App</h1>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/blog' element={<BlogPostPage blogs={blogs}/>} />
        <Route path='/admin' element={<AdminPage />} />
        <Route path='/login' element={<LogInPage />} />

        <Route path='/blog/:slug' element={<BlogDetailsPage blogs={blogs}/>} />
        
         {/*<Route path='/' element={} />
        <Route path='/' element={} /> */}
      </Routes>
    </>
  )
}

export default App
