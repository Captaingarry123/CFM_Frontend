import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import CrewList from '../CrewList';
import { localToday } from '../../forms/postedLists';
import { listCrewOnBoard } from '../../../services/v2/crewApi';

jest.mock('../../../services/v2/crewApi');

const person = (fullName, rank, rankName, contractEndsOn) => ({
  id: fullName, fullName, rank, rankName, nationality: 'Indian', vesselId: 'v1', vesselName: 'MV Test', signedOnAt: '2026-08-01T10:00:00Z', signOnPort: 'Singapore', contractRef: 'CRW-1', contractEndsOn,
});

beforeEach(() => jest.resetAllMocks());

test('shows the crew of a department, and whose contract is over', async () => {
  listCrewOnBoard.mockResolvedValue({ items: [
    person('Asha Rao', 'second-officer', 'Second Officer', '2020-01-01'), person('Ben Roy', 'bosun', 'Bosun', '9000-01-01'), person('Cem Kaya', 'eto', 'ETO', localToday()),
  ] });
  render(<CrewList group="deck" />);
  expect(await screen.findByText('Deck crew on board: 2')).toBeInTheDocument();
  expect(screen.queryByText('Cem Kaya')).not.toBeInTheDocument();
  expect(screen.getByText('2020-01-01, over')).toBeInTheDocument();
  expect(screen.getAllByText('2026-08-01, Singapore')).toHaveLength(2);
  fireEvent.change(screen.getByLabelText('Search crew'), { target: { value: 'bosun' } });
  expect(screen.queryByText('Asha Rao')).not.toBeInTheDocument();
});

test('a failed load never says that nobody is on board', async () => {
  listCrewOnBoard.mockRejectedValue(new Error('offline'));
  render(<CrewList group="all" />);
  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(screen.queryByText(/Nobody is signed on/)).not.toBeInTheDocument();
});
