import { Link, useNavigate, useParams } from 'react-router-dom';
import ClassForm from '../components/ClassForm';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';

function EditClassPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { classes, isLoading, error } = useClasses();
  const updateClass = useClassStore((state) => state.updateClass);

  if (isLoading) return <p>Loading class...</p>;
  if (error) return <p role="alert">{error}</p>;

  const fitnessClass = classes.find((c) => c.id === id);

  if (!fitnessClass) {
    return (
      <>
        <h1>Class not found</h1>
        <Link to="/classes">Back to classes</Link>
      </>
    );
  }

  return (
    <>
      <h1>Edit class</h1>
      <p>Changes are temporary and reset when you refresh.</p>
      <ClassForm
        initialValues={fitnessClass}
        submitLabel="Save changes"
        onSubmit={(data) => {
          updateClass({ ...data, id: fitnessClass.id });
          navigate(`/classes/${fitnessClass.id}`);
        }}
      />
    </>
  );
}

export default EditClassPage;

