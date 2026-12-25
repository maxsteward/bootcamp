// Importing necessary components and hooks from react
import Navbar from '../components/Navbar';
import { useState } from 'react';


// NewBlog component for creating a new blog post
function NewBlog() {
    // Using useState hook for managing local state for title, author, and description
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");

    // How do we incoporate authentication into our posts to the database?


    // handleSubmit function for handling the form submission
    const handleSubmit = (event) => {
        // Preventing the default form submission behavior
        event.preventDefault();

        // How should we build out the fetch to the backend?

    }

    return (
        <>        
            <Navbar />
            <div className="container">
                <h1 className="text-center my-4">New Blog Post</h1>
                {/* The form for creating a new blog post */}
                <form onSubmit={handleSubmit}>

                    {/* What does our form need? */}

                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
        </>

    )
}

export default NewBlog