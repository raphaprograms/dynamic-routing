import { Link } from "react-router-dom";

interface BlogPostProps {
    blogs: []
}

function BlogPostPage({blogs}: BlogPostProps) {
    console.log(blogs);

    return (
        <>
            <h2>Blog Post Page</h2>
            <ul>
                {blogs && blogs.map(blog => (
                    <li key={blog.id}>
                        <Link 
                            to={`/blog/${blog.slug}`}>
                            {blog.title}
                            {/* {<p>{blog.content}</p>} */}
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}

export default BlogPostPage;