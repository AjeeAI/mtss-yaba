import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AnnouncementModal from '@/components/AnnouncementModal';

// Mock next/navigation usePathname
vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('AnnouncementModal Component', () => {
  const mockAnnouncements = [
    {
      id: 1,
      title: 'Resumption Date Announced',
      message: 'School resumes next Monday at 8:00 AM.',
      created_at: new Date('2026-09-01').toISOString(),
      expires_at: null,
    },
    {
      id: 2,
      title: 'PTA General Meeting',
      message: 'Join us for the termly meeting in the school hall.',
      created_at: new Date('2026-08-20').toISOString(),
      expires_at: null,
    },
  ];

  it('does not render when isOpen is false', () => {
    const { container } = render(
      <AnnouncementModal
        isOpen={false}
        onClose={vi.fn()}
        announcements={mockAnnouncements}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders official updates and announcement items when open', () => {
    render(
      <AnnouncementModal
        isOpen={true}
        onClose={vi.fn()}
        announcements={mockAnnouncements}
      />
    );

    expect(screen.getByText('Official Updates')).toBeInTheDocument();
    expect(screen.getByText('Resumption Date Announced')).toBeInTheDocument();
    expect(screen.getByText('School resumes next Monday at 8:00 AM.')).toBeInTheDocument();
    expect(screen.getByText('PTA General Meeting')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument(); // Badge on first announcement
  });

  it('triggers onClose when dismiss or acknowledge button is clicked', () => {
    const onClose = vi.fn();
    render(
      <AnnouncementModal
        isOpen={true}
        onClose={onClose}
        announcements={mockAnnouncements}
      />
    );

    fireEvent.click(screen.getByText('Acknowledge & Close'));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTitle('Dismiss'));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});
