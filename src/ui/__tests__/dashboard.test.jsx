import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DashboardPage, MAX_STATS } from '../index';

test('shows real numbers, a dash for missing ones, and caps tiles at 6', () => {
  const stats = Array.from({ length: 8 }, (_, i) => ({ id: `s${i}`, label: `Stat ${i}`, value: i === 1 ? null : 1200 + i }));
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  render(<DashboardPage title="Dashboard" stats={stats} />);
  expect(screen.getByText('1,200')).toBeInTheDocument();
  expect(screen.getByText('Stat 1').nextSibling).toHaveTextContent('—');
  expect(screen.queryByText(`Stat ${MAX_STATS}`)).not.toBeInTheDocument();
  expect(warn).toHaveBeenCalled();
  warn.mockRestore();
});

test('sorts actions by priority, shows the count, and handles the empty case', () => {
  const onClick = jest.fn();
  const { rerender } = render(
    <DashboardPage
      title="Dashboard"
      actions={[
        { id: 'a', title: 'Low thing', severity: 'low' },
        { id: 'b', title: 'Urgent thing', severity: 'high', onClick },
      ]}
    />
  );
  expect(screen.getByText('Needs your action (2)')).toBeInTheDocument();
  const items = screen.getAllByRole('listitem');
  expect(items[0]).toHaveTextContent('Urgent thing');
  fireEvent.click(screen.getByText('Urgent thing'));
  expect(onClick).toHaveBeenCalled();

  rerender(<DashboardPage title="Dashboard" actions={[]} />);
  expect(screen.getByText('Nothing needs your attention.')).toBeInTheDocument();
});

test('loading shows dashes, not zeros', () => {
  render(<DashboardPage title="Dashboard" loading stats={[{ id: 'x', label: 'On board', value: 0 }]} />);
  expect(screen.getByText('On board').nextSibling).toHaveTextContent('—');
  expect(screen.getByText('Loading…')).toBeInTheDocument();
});
