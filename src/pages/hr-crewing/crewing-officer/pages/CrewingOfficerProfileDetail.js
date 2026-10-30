import PortalCrewProfileDetail from '../../../../components/portal/PortalCrewProfileDetail';

const CrewingOfficerProfileDetail = (props) => (
  <PortalCrewProfileDetail
    {...props}
    screenId="s-crewprofile-detail"
    backScreenId="s-crewprofile"
    tabStorageKey="co-portal-tab-state"
  />
);

export default CrewingOfficerProfileDetail;
