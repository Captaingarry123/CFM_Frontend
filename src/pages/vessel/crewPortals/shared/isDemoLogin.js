/** Only the demo login sees example data: made-up jobs are a danger on a real ship. */
export default function isDemoLogin() {
  try {
    return Boolean(JSON.parse(sessionStorage.getItem('crewPortalSession') || 'null')?.demoLogin);
  } catch {
    return false;
  }
}
