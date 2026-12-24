/** Numbers next to the sidebar items: how much is waiting on me behind each screen. */
import { useWorkspace } from '../../components/risk/workspaceContext';
import { isPast } from '../../components/risk/rules';

const WORKFLOW_BEHIND = {
  recommendations: 'WF-RREC',
  'treatment-actions': 'WF-RTA',
  escalations: 'WF-ESC',
  tasks: 'WF-TSK',
  'vendor-screening': 'WF-SCR',
  'bank-changes': 'WF-SDU',
  'gifts-interests': 'WF-GFT',
  'data-protection': 'WF-DPR',
};

export function useNavBadges() {
  const { model } = useWorkspace();
  if (!model) return {};
  const badges = {
    inbox: model.waitingOnMe.length,
    'action-follow-up': model.actionsWithOwners.filter((action) => isPast(action.data.dueDate)).length,
  };
  Object.entries(WORKFLOW_BEHIND).forEach(([screen, workflow]) => {
    badges[screen] = model.waitingOnMe.filter((record) => record.workflow === workflow).length;
  });
  return badges;
}
