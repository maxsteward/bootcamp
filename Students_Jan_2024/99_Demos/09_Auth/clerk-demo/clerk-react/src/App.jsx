// Importing Bootstrap CSS for styling
import "bootstrap/dist/css/bootstrap.min.css";
// Importing ClerkProvider from Clerk for user Auth
import { ClerkProvider } from "@clerk/clerk-react";
//Import react-router components
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Different pages aka views
import Homepage from "./routes/Homepage";
import MyBlogs from "./routes/MyBlogs"
import NewBlog from './routes/NewBlog';
import Success from './routes/Success';



function App() {

  //Import our pub key from cleark for user auth
 const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

 //Check if key is imported correctly, if not, throw error
 if(!PUBLISHABLE_KEY){
  throw new Error("Missing Publishable Key")
 }

  return (
    <>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <Router>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/myblogs" element={<MyBlogs />} />
          <Route path="/newpost" element={<NewBlog />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </Router>
    </ClerkProvider>
    </>
  );
}

export default App;
