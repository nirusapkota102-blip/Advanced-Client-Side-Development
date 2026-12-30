import ClassCard from '../components/ClassCard';
import { useClasses } from '../hooks/useClasses';

function ClassesPage() {
  const { classes, isLoading, error } = useClasses();

  if (isLoading) return <p>Loading classes...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <>
      <h1>Classes</h1>
      {classes.length === 0 ? (
        <p>No classes available.</p>
      ) : (
        classes.map((c) => <ClassCard key={c.id} fitnessClass={c} />)
      )}
    </>
  );
}

export default ClassesPage;


