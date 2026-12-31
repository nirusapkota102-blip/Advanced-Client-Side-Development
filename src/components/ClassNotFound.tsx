import { Link } from 'react-router-dom';

function ClassNotFound() {
  return (
    <>
      <h1>Class not found</h1>
      <Link to="/classes">Back to classes</Link>
    </>
  );
}

export default ClassNotFound;
