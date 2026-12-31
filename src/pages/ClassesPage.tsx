import { useState } from 'react';
import ClassCard from '../components/ClassCard';
import StatusMessage from '../components/StatusMessage';
import { useClasses } from '../hooks/useClasses';

function ClassesPage() {
  const { classes, isLoading, error } = useClasses();
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('All');

  if (isLoading) return <StatusMessage message="Loading classes..." />;
  if (error) return <StatusMessage message={error} isError />;

  const term = search.trim().toLowerCase();
  const results = classes.filter(
    (c) =>
      (level === 'All' || c.level === level) &&
      (c.name.toLowerCase().includes(term) || c.instructor.toLowerCase().includes(term)),
  );

  return (
    <>
      <h1>Classes</h1>

      <label htmlFor="search">Search by class or instructor</label>
      <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />

      <label htmlFor="level-filter">Level</label>
      <select id="level-filter" value={level} onChange={(e) => setLevel(e.target.value)}>
        <option>All</option>
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <p aria-live="polite">
        {results.length} {results.length === 1 ? 'class' : 'classes'} found
      </p>

      {results.length === 0 ? (
        <p>No classes match your search.</p>
      ) : (
        <div className="grid">
          {results.map((c) => <ClassCard key={c.id} fitnessClass={c} />)}
        </div>
      )}
    </>
  );
}

export default ClassesPage;
