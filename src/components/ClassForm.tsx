import { useState } from 'react';
import type { FitnessClass, Level } from '../types/fitnessClass';

type ClassData = Omit<FitnessClass, 'id'>;
type FormValues = Record<keyof ClassData, string>;
type Errors = Partial<Record<keyof ClassData, string>>;

interface ClassFormProps {
  initialValues?: ClassData;
  submitLabel: string;
  onSubmit: (data: ClassData) => void;
}

const emptyValues: FormValues = {
  name: '', instructor: '', date: '', time: '',
  durationMinutes: '60', capacity: '20', booked: '0', level: 'Beginner',
};

const fields: { key: keyof ClassData; label: string; type: string }[] = [
  { key: 'name', label: 'Class name', type: 'text' },
  { key: 'instructor', label: 'Instructor', type: 'text' },
  { key: 'date', label: 'Date', type: 'date' },
  { key: 'time', label: 'Time', type: 'time' },
  { key: 'durationMinutes', label: 'Duration (minutes)', type: 'number' },
  { key: 'capacity', label: 'Capacity', type: 'number' },
  { key: 'booked', label: 'Places booked', type: 'number' },
];

const isWholeNumber = (value: string, min: number, max: number) => {
  const n = Number(value);
  return value !== '' && Number.isInteger(n) && n >= min && n <= max;
};

function validate(v: FormValues): Errors {
  const errors: Errors = {};
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

  if (v.name.trim().length < 3) errors.name = 'Enter at least 3 characters.';
  if (v.instructor.trim().length < 3) errors.instructor = 'Enter at least 3 characters.';
  if (!v.date) errors.date = 'Choose a date.';
  else if (v.date < today) errors.date = 'The date cannot be in the past.';
  if (!v.time) errors.time = 'Choose a time.';
  if (!isWholeNumber(v.durationMinutes, 15, 180)) errors.durationMinutes = 'Enter 15 to 180.';
  if (!isWholeNumber(v.capacity, 1, 50)) errors.capacity = 'Enter 1 to 50.';
  if (!isWholeNumber(v.booked, 0, Number(v.capacity))) errors.booked = 'Enter 0 up to the capacity.';

  return errors;
}

function ClassForm({ initialValues, submitLabel, onSubmit }: ClassFormProps) {
  const [values, setValues] = useState<FormValues>(() =>
    initialValues
      ? {
          ...initialValues,
          durationMinutes: String(initialValues.durationMinutes),
          capacity: String(initialValues.capacity),
          booked: String(initialValues.booked),
        }
      : emptyValues,
  );
  const [touched, setTouched] = useState<Partial<Record<keyof ClassData, boolean>>>({});

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  const change = (key: keyof ClassData, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({
      name: values.name.trim(),
      instructor: values.instructor.trim(),
      date: values.date,
      time: values.time,
      durationMinutes: Number(values.durationMinutes),
      capacity: Number(values.capacity),
      booked: Number(values.booked),
      level: values.level as Level,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {fields.map(({ key, label, type }) => {
        const error = touched[key] ? errors[key] : undefined;
        return (
          <div key={key}>
            <label htmlFor={key}>{label}</label>
            <input
              id={key}
              type={type}
              value={values[key]}
              onChange={(e) => change(key, e.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, [key]: true }))}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${key}-error` : undefined}
            />
            {error && <p id={`${key}-error`} role="alert">{error}</p>}
          </div>
        );
      })}

      <div>
        <label htmlFor="level">Level</label>
        <select id="level" value={values.level} onChange={(e) => change('level', e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <button type="submit" disabled={!isValid}>{submitLabel}</button>
    </form>
  );
}

export default ClassForm;
