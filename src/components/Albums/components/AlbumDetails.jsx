import { useParams } from "react-router";
import useFetch from "../../Posts/hooks/useFetch";

function AlbumDetails() {
  const { id } = useParams();
  const { data, isLoading, isError } = useFetch(
    `https://jsonplaceholder.typicode.com/albums/${id}`,
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error loading album details</div>;
  }

  return (
    <div>
      <h2>
        {data.id} : {data.title}
      </h2>
    </div>
  );
}

export default AlbumDetails;
