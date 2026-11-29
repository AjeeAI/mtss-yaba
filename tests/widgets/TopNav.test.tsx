import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TopNav from '@/components/admin/TopNav';

// Default mock for pathname
let currentPath = '/admin/dashboard';
vi.mock('next/navigation', () => ({
  usePathname: () => currentPath,
}));

describe('TopNav Component', () => {
  it('renders search and public navigation on admin dashboard', () => {
    currentPath = '/admin/dashboard';
    const onToggle = vi.fn();

    render(<TopNav onToggleSidebar={onToggle} />);

    expect(screen.getByPlaceholderText('Search Announcements...')).toBeInTheDocument();
    expect(screen.getByText('Public Site')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('calls onToggleSidebar when mobile toggle is clicked', () => {
    const onToggle = vi.fn();
    render(<TopNav onToggleSidebar={onToggle} />);

    const menuButtons = screen.getAllByLabelText('Toggle Sidebar');
    fireEvent.click(menuButtons[0]);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
