import { useNavigate } from 'react-router-dom';
import ClassForm from '../components/ClassForm';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';
import { useClassStore } from '../store/classStore';

function AddClassPage() {
  const navigate = useNavigate();
  const { isLoading, error } = useClasses();
  const addClass = useClassStore((state) => state.addClass);

  if (isLoading) return <StatusMessage message="Loading..." />;
  if (error) return <StatusMessage message={error} isError />;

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
