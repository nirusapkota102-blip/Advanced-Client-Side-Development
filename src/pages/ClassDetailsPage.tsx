import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ClassNotFound from '../components/ClassNotFound';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';
import { useAuthStore } from '../store/authStore';
import { useClassStore } from '../store/classStore';

function ClassDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { classes, isLoading, error } = useClasses();
  const deleteClass = useClassStore((state) => state.deleteClass);
  const token = useAuthStore((state) => state.token);
  const [confirming, setConfirming] = useState(false);

  if (isLoading) return <StatusMessage message="Loading class..." />;
  if (error) return <StatusMessage message={error} isError />;

  const fitnessClass = classes.find((c) => c.id === id);

  if (!fitnessClass) return <ClassNotFound />;

  const spacesLeft = fitnessClass.capacity - fitnessClass.booked;

  const handleDelete = () => {
    deleteClass(fitnessClass.id);
    navigate('/classes');
  };

  return (
    <>
      <h1>{fitnessClass.name}</h1>
      <p>Instructor: {fitnessClass.instructor}</p>
      <p>Date: {fitnessClass.date} at {fitnessClass.time}</p>
      <p>Duration: {fitnessClass.durationMinutes} minutes</p>
      <p>Level: {fitnessClass.level}</p>
      <p>{spacesLeft > 0 ? `${spacesLeft} spaces left` : 'Fully booked'}</p>

      {!token ? (
        <p><Link to="/login" state={{ from: `/classes/${fitnessClass.id}` }}>Log in</Link> to edit or delete this class.</p>
      ) : (
        <>
          <p><Link to={`/classes/${fitnessClass.id}/edit`}>Edit class</Link></p>

          {confirming ? (
            <div role="group" aria-label="Confirm delete">
              <p>Delete {fitnessClass.name}? This cannot be undone.</p>
              <button type="button" onClick={handleDelete}>Yes, delete</button>{' '}
              <button type="button" onClick={() => setConfirming(false)}>Cancel</button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirming(true)}>Delete class</button>
          )}
        </>
      )}

      <p><Link to="/classes">Back to classes</Link></p>
    </>
  );
}

export default ClassDetailsPage;
