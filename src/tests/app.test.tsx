import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import ClassCard from '../components/ClassCard';
import ClassForm from '../components/ClassForm';
import ProtectedRoute from '../components/ProtectedRoute';
import { useAuthStore } from '../store/authStore';
import { useClassStore } from '../store/classStore';
import type { FitnessClass } from '../types/fitnessClass';

const yoga: FitnessClass = {
  id: '1', name: 'Morning Yoga', instructor: 'Anita Sharma', date: '2099-01-01',
  time: '07:00', durationMinutes: 60, capacity: 20, booked: 12, level: 'Beginner',
};

const fill = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe('ClassCard', () => {
  it('shows the class name and spaces left', () => {
    render(<MemoryRouter><ClassCard fitnessClass={yoga} /></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'Morning Yoga' })).toBeInTheDocument();
    expect(screen.getByText('8 spaces left')).toBeInTheDocument();
  });

  it('shows Fully booked when there are no spaces', () => {
    render(<MemoryRouter><ClassCard fitnessClass={{ ...yoga, booked: 20 }} /></MemoryRouter>);
    expect(screen.getByText('Fully booked')).toBeInTheDocument();
  });
});

describe('ClassForm', () => {
  it('disables the button and shows an error for an empty name', () => {
    render(<ClassForm submitLabel="Add class" onSubmit={vi.fn()} />);
    fireEvent.blur(screen.getByLabelText('Class name'));
    expect(screen.getByRole('alert')).toHaveTextContent('Enter at least 3 characters.');
    expect(screen.getByRole('button', { name: 'Add class' })).toBeDisabled();
  });

  it('submits valid data', () => {
    const onSubmit = vi.fn();
    render(<ClassForm submitLabel="Add class" onSubmit={onSubmit} />);
    fill('Class name', 'Evening Yoga');
    fill('Instructor', 'Anita Sharma');
    fill('Date', '2099-01-01');
    fill('Time', '18:00');
    fireEvent.click(screen.getByRole('button', { name: 'Add class' }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ name: 'Evening Yoga', capacity: 20 }));
  });
});

describe('stores', () => {
  it('creates, updates and deletes a class', () => {
    useClassStore.setState({ classes: [] });
    useClassStore.getState().addClass(yoga);
    const added = useClassStore.getState().classes[0];

    useClassStore.getState().updateClass({ ...added, name: 'Sunset Yoga' });
    expect(useClassStore.getState().classes[0].name).toBe('Sunset Yoga');

    useClassStore.getState().deleteClass(added.id);
    expect(useClassStore.getState().classes).toHaveLength(0);
  });

  it('only logs in with the correct password', () => {
    useAuthStore.getState().logout();
    expect(useAuthStore.getState().login('admin', 'wrong')).toBe(false);
    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().login('admin', 'fitness123')).toBe(true);
    expect(useAuthStore.getState().token).not.toBeNull();
  });
});

describe('ProtectedRoute', () => {
  it('redirects a logged-out visitor to login', () => {
    useAuthStore.getState().logout();
    render(
      <MemoryRouter initialEntries={['/add']}>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/add" element={<p>Secret page</p>} />
          </Route>
          <Route path="/login" element={<p>Login page</p>} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Secret page')).not.toBeInTheDocument();
  });
});
