import { SignedIn, useUser } from "@clerk/clerk-react"
import { useState } from "react";
import Navbar from "../components/Navbar"


function MyBlogs() {

    const [posts, setPosts] = useState([]);


    if (!Array.isArray(posts)) {
        return (
            <>
                <Navbar />
                <div className="container mt-5">
                    <h1 className="text-center">You have no blog posts yet.</h1>
                </div>
            </>
        );
    }

    return (
        <>
            <SignedIn>
                <Navbar />
                <div className="container mt-5">
                    <h1 className="text-center">My Personal Blogs</h1>
                    <div className="row mt-5">
                        {/* Map over the posts and create a BlogCard for each one */}
                        {posts.map((post) => (
                            <div>
                                {/* How should the data be displayed? */}
                            </div>
                        ))}
                    </div>
                </div>
            </SignedIn>
        </>
    )
}

export default MyBlogs