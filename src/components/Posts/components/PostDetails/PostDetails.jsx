import { useParams } from "react-router";
import usePost from "../../hooks/usePost";

function PostDetails() {
  const { id } = useParams();
  const { data, isLoading, isError } = usePost(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading post details</div>;
  }

  return (
    <div>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
    </div>
  );
}

export default PostDetails;
