import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      <h1>Fitness Class Booking</h1>
      <p>Browse and manage fitness classes.</p>
      <p>Changes you make are temporary and reset when you refresh the page.</p>
      <Link to="/classes">View classes</Link>
    </>
  );
}

export default HomePage;

