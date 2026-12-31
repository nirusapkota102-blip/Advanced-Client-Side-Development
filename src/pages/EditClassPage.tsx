import { useNavigate, useParams } from 'react-router-dom';
import ClassForm from '../components/ClassForm';
import ClassNotFound from '../components/ClassNotFound';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';

function EditClassPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { classes, isLoading, error } = useClasses();
  const updateClass = useClassStore((state) => state.updateClass);

  if (isLoading) return <StatusMessage message="Loading class..." />;
  if (error) return <StatusMessage message={error} isError />;

  const fitnessClass = classes.find((c) => c.id === id);

  if (!fitnessClass) return <ClassNotFound />;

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
