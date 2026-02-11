import usePosts from "./hooks/usePosts";
import useFetch from "./hooks/useFetch";
import { Link } from "react-router";

// function Posts() {
//   const { posts, isLoading, isError } = usePosts();

//   if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (isError) {
//     return <p>Something went wrong...</p>;
//   }

//   return (
//     <>
//       {posts.map((post) => (
//         <p key={post.id}>{post.title}</p>
//       ))}
//     </>
//   );
// }

function Posts() {
  const {
    data: posts,
    isLoading,
    isError,
  } = useFetch("https://jsonplaceholder.typicode.com/posts");

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Something went wrong...</p>;
  }

  return (
    <>
      {posts.map((post) => (
        <>
          <Link key={post.id} to={`/posts/${post.id}`}>
            {post.title}
          </Link>
          <br />
          <br />
        </>
      ))}
    </>
  );
}

export default Posts;
