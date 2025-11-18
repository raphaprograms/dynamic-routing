import { useParams, Link } from "react-router-dom";

interface BlogDetailsPageProps {
    blogs: []
}

function BlogDetailsPage({blogs}: BlogDetailsPageProps) {
    const {slug} = useParams();
    console.log(slug);

    const blog = blogs.find((blog) => blog.slug === slug);
    console.log(blog);

    if (!blog) return <h1>Blog Not Found: {slug}   <Link to="/">Home</Link></h1>

    return (
        <main>
            <Link to='/blog'>Back</Link>
            <h1>Product Detail Page</h1>
            <h3>{blog.title}</h3>
            <p>{blog.content}</p>

            
        </main>
    )
}

export default BlogDetailsPage;