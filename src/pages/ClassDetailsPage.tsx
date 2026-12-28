import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useClassStore } from '../store/classStore';

function ClassDetailsPage() {
  const { id } = useParams();
  const { classes, status, error, loadClasses } = useClassStore();

  useEffect(() => {
    loadClasses();
  }, [loadClasses]);

  if (status === 'idle' || status === 'loading') return <p>Loading class...</p>;
  if (status === 'error') return <p role="alert">{error}</p>;

  const fitnessClass = classes.find((c) => c.id === id);

  if (!fitnessClass) {
    return (
      <>
        <h1>Class not found</h1>
        <Link to="/classes">Back to classes</Link>
      </>
    );
  }

  const spacesLeft = fitnessClass.capacity - fitnessClass.booked;

  return (
    <>
      <h1>{fitnessClass.name}</h1>
      <p>Instructor: {fitnessClass.instructor}</p>
      <p>Date: {fitnessClass.date} at {fitnessClass.time}</p>
      <p>Duration: {fitnessClass.durationMinutes} minutes</p>
      <p>Level: {fitnessClass.level}</p>
      <p>{spacesLeft > 0 ? `${spacesLeft} spaces left` : 'Fully booked'}</p>
      <Link to="/classes">Back to classes</Link>
    </>
  );
}

export default ClassDetailsPage;

