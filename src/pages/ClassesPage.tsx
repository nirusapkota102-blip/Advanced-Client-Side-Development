import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useClassStore } from '../store/classStore';

function ClassesPage() {
  const { classes, status, error, loadClasses } = useClassStore();

  useEffect(() => {
    loadClasses();
  }, [loadClasses]);

  if (status === 'idle' || status === 'loading') return <p>Loading classes...</p>;
  if (status === 'error') return <p role="alert">{error}</p>;

  return (
    <>
      <h1>Classes</h1>
      {classes.length === 0 ? (
        <p>No classes available.</p>
      ) : (
        <ul>
          {classes.map((c) => (
            <li key={c.id}>
              <Link to={`/classes/${c.id}`}>{c.name}</Link> with {c.instructor}, {c.date} at {c.time}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default ClassesPage;

