import { useNavigate } from 'react-router-dom';
import ClassForm from '../components/ClassForm';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';

function AddClassPage() {
  const navigate = useNavigate();
  const { isLoading, error } = useClasses();
  const addClass = useClassStore((state) => state.addClass);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <>
      <h1>Add class</h1>
      <p>New classes are temporary and disappear when you refresh.</p>
      <ClassForm
        submitLabel="Add class"
        onSubmit={(data) => {
          addClass(data);
          navigate('/classes');
        }}
      />
    </>
  );
}

export default AddClassPage;
