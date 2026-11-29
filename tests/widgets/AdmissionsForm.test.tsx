import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AdmissionsForm from '@/components/AdmissionsForm';

describe('AdmissionsForm Component', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders all core application sections', () => {
    render(<AdmissionsForm />);

    expect(screen.getByText('Parent / Guardian Information')).toBeInTheDocument();
    expect(screen.getByText('Student Information')).toBeInTheDocument();
    expect(screen.getByText('Application Details')).toBeInTheDocument();
    expect(screen.getByText('Submit Application')).toBeInTheDocument();
  });

  it('shows special needs description textarea only when checkbox is checked', () => {
    render(<AdmissionsForm />);

    const specialNeedsCheckbox = screen.getByLabelText(
      'Does the student have any special learning or medical needs?'
    );
    expect(screen.queryByLabelText("Please describe the student's support needs *")).not.toBeInTheDocument();

    fireEvent.click(specialNeedsCheckbox);
    expect(screen.getByLabelText("Please describe the student's support needs *")).toBeInTheDocument();
  });

  it('displays validation error if confirmation checkbox is not checked', async () => {
    const { container } = render(<AdmissionsForm />);
    const form = container.querySelector('form')!;
    fireEvent.submit(form);

    expect(
      await screen.findByText('You must confirm the information is accurate.')
    ).toBeInTheDocument();
  });

  it('submits form successfully when valid', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    } as Response);

    const { container } = render(<AdmissionsForm />);
    const form = container.querySelector('form')!;

    // Check confirmation checkbox
    const confirmCheckbox = screen.getByLabelText(/I confirm that the information provided is accurate/i);
    fireEvent.click(confirmCheckbox);

    fireEvent.submit(form);

    await waitFor(() => {
      expect(
        screen.getByText(/Application submitted successfully!/i)
      ).toBeInTheDocument();
    });
  });
});
