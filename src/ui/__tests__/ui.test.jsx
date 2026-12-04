import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { DataTable, Pagination } from '..';
import { pageList } from '../Pagination';

test('pageList keeps first, last and neighbours with ellipses', () => {
  expect(pageList(1, 5)).toEqual([1, 2, 3, 4, 5]);
  expect(pageList(10, 20)).toEqual([1, '…', 9, 10, 11, '…', 20]);
  expect(pageList(1, 20)).toEqual([1, 2, '…', 20]);
});

test('Pagination reports the visible range and moves pages', () => {
  const onPageChange = jest.fn();
  render(<Pagination page={2} pageSize={10} total={35} onPageChange={onPageChange} />);
  expect(screen.getByLabelText('Pagination')).toHaveTextContent('Showing 11–20 of 35');
  fireEvent.click(screen.getByLabelText('Next page'));
  expect(onPageChange).toHaveBeenCalledWith(3);
});

test('DataTable pages rows client-side', () => {
  const rows = Array.from({ length: 23 }, (_, i) => ({ id: i, name: `Crew ${i + 1}` }));
  render(<DataTable columns={[{ key: 'name', label: 'Name' }]} rows={rows} />);
  expect(screen.getByText('Crew 10')).toBeInTheDocument();
  expect(screen.queryByText('Crew 11')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('3'));
  expect(screen.getByText('Crew 23')).toBeInTheDocument();
});

test('DataTable shows the empty message', () => {
  render(<DataTable columns={[{ key: 'name', label: 'Name' }]} rows={[]} emptyMessage="Nothing here" />);
  expect(screen.getByText('Nothing here')).toBeInTheDocument();
});
