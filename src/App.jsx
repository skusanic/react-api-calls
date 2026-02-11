import { Routes, Route, Link } from "react-router";
import Users from "./components/Users";
import Posts from "./components/Posts";
import PostDetails from "./components/Posts/components/PostDetails";
import Albums from "./components/Albums";
import AlbumDetails from "./components/Albums/components/AlbumDetails";

function App() {
  return (
    <>
      <nav>
        <Link to="/">Users</Link>
        <Link to="/posts">Posts</Link>
        <Link to="/albums">Albums</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/albums" element={<Albums />} />
        <Route path="/albums/:id" element={<AlbumDetails />} />
      </Routes>
    </>
  );
}

export default App;
