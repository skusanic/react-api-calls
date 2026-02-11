import useFetch from "../Posts/hooks/useFetch";
import { Link } from "react-router";

function Albums() {
  const {
    data: albums,
    isLoading,
    isError,
  } = useFetch("https://jsonplaceholder.typicode.com/albums");

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Something went wrong...</p>;
  }

  return (
    <>
      {albums.map((album) => (
        <>
          <Link key={album.id} to={`/albums/${album.id}`}>
            {album.title}
          </Link>
          <br />
          <br />
        </>
      ))}
    </>
  );
}

export default Albums;
