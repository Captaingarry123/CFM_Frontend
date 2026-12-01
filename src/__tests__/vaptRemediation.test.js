import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PortalGlobalSearch from '../components/shared/PortalGlobalSearch';
import ApprovalDetailModal from '../components/shared/ApprovalDetailModal';
import CoDashboardScreen from '../pages/hr-crewing/crewing-officer/pages/CoDashboardScreen';
import { buildApprovalActionCell } from '../services/crewChangeWiring';
import { fetchCrewingKpis } from '../services/crewingPhase1Api';
import { api } from '../utils/api';

jest.mock('../utils/api', () => ({
  api: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    defaults: { headers: { common: {} } },
  },
}));

jest.mock('../services/crewingPhase1Api', () => ({
  fetchCrewingKpis: jest.fn(),
}));

jest.mock('../hooks/useLiveSocketRefresh', () => () => {});

describe('VAPT Remediation UI Checks (U14, U19)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('U14: PortalGlobalSearch displays explicit empty state on Enter when no records match', async () => {
    api.get.mockResolvedValue({ data: { crews: [] } });
    render(
      <PortalGlobalSearch
        vessels={[{ _id: 'v1', name: 'MV Pacific Star', imo: '9000001' }]}
        approvals={[]}
        screens={[{ id: 's-dash', text: 'Dashboard' }]}
      />
    );

    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'Horizon Trader' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText(/No matching vessels, crew, or approvals found/i)).toBeInTheDocument();
    });
  });

  test('U14: PortalGlobalSearch displays matching vessel and navigates on click', async () => {
    api.get.mockResolvedValue({ data: { crews: [] } });
    const onSelectScreen = jest.fn();
    render(
      <PortalGlobalSearch
        vessels={[{ _id: 'v1', name: 'MV Horizon Trader', imo: '9123456' }]}
        vesselSearchScreenId="s-fleet-vessels"
        onSelectScreen={onSelectScreen}
      />
    );

    const input = screen.getByRole('searchbox');
    fireEvent.change(input, { target: { value: 'Horizon Trader' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    const option = await screen.findByRole('option');
    expect(option).toHaveTextContent('MV Horizon Trader');
    fireEvent.click(option);
    expect(onSelectScreen).toHaveBeenCalledWith('s-fleet-vessels', expect.anything());
  });

  test('U19: Contract approval View button uses data-approval-view instead of data-cc-view', () => {
    const html = buildApprovalActionCell(
      {
        _id: 'apr-contract-1',
        type: 'contract',
        relatedModel: 'CrewAssignment',
        relatedId: { _id: 'asg-123' },
        status: 'pending',
      },
      { actorRoleKey: 'crewing_superintendent' }
    );
    expect(html).toContain('data-approval-view="apr-contract-1"');
    expect(html).not.toContain('data-cc-view="asg-123"');
  });

  test('U19: ApprovalDetailModal loads and displays contract approval details', async () => {
    api.get.mockResolvedValue({
      data: {
        data: {
          _id: 'apr-contract-1',
          referenceCode: 'CON-2026-009',
          type: 'contract',
          typeLabel: 'Contract',
          status: 'pending',
          title: 'Contract Approval: Capt. John Smith',
          requestedByName: 'Crewing Officer',
          currentApproverLabel: 'Crewing Superintendent',
          contractView: {
            contract: 'SEA-2026-0009',
            crew: 'Capt. John Smith',
            rank: 'Master',
            vessel: 'MV Horizon Trader',
            duration: '6 months',
            signOn: '01-Nov-26',
            signOff: '01-May-27',
            value: '$12,500/mo',
            review: 'DPA & Crewing Officer',
          },
        },
      },
    });

    render(
      <ApprovalDetailModal
        open={true}
        approvalId="apr-contract-1"
        actorRoleKey="crewing_superintendent"
        onClose={jest.fn()}
      />
    );

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByDisplayValue('SEA-2026-0009')).toBeInTheDocument();
      expect(screen.getByDisplayValue('Capt. John Smith')).toBeInTheDocument();
    });
  });

  test('U18: CoDashboardScreen renders explicit tenant managed crew pool scope label', async () => {
    fetchCrewingKpis.mockResolvedValue({
      overview: {
        managedCrew: 112,
        crewScopeLabel: 'Tenant Managed Crew Pool',
        vesselCount: 54,
        crewChangesDue30: 2,
        certsExpiringSoon: 6,
        certsExpired: 1,
        tasksActive: 0,
        tasksDueToday: 0,
        tasksOverdue: 0,
        travelBookingsPending: 0,
        actionItems: [],
        vesselManning: [],
        expiryAlerts: [],
      },
      sidebar: {},
    });

    render(<CoDashboardScreen />);
    expect(await screen.findByText('112')).toBeInTheDocument();
    expect(screen.getByText(/Tenant Managed Crew Pool · 54 vessels/i)).toBeInTheDocument();
  });
});
