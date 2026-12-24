/** Numbers next to the sidebar items: how much is waiting on me behind each screen. */
import { useWorkspace } from '../../components/risk/workspaceContext';

const WORKFLOW_BEHIND = {
  jobs: 'WF-JOB', permits: 'WF-PTW', hazards: 'WF-HAZ', injuries: 'WF-INJ', consultations: 'WF-MED',
};

export function useNavBadges() {
  const { model } = useWorkspace();
  if (!model) return {};
  const waitingIn = (workflow) => model.waitingOnMe.filter((record) => record.workflow === workflow).length;
  return {
    inbox: model.waitingOnMe.length,
    ...Object.fromEntries(Object.entries(WORKFLOW_BEHIND).map(([screen, workflow]) => [screen, waitingIn(workflow)])),
  };
}
