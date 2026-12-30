import { Link } from 'react-router-dom';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassCardProps {
  fitnessClass: FitnessClass;
}

function ClassCard({ fitnessClass }: ClassCardProps) {
  const { id, name, instructor, date, time, level, capacity, booked } = fitnessClass;
  const spacesLeft = capacity - booked;

  return (
    <article>
      <h2>
        <Link to={`/classes/${id}`}>{name}</Link>
      </h2>
      <p>{instructor} | {level}</p>
      <p>{date} at {time}</p>
      <p>{spacesLeft > 0 ? `${spacesLeft} spaces left` : 'Fully booked'}</p>
    </article>
  );
}

export default ClassCard;
