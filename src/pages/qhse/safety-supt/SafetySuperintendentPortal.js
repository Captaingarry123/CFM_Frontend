import { useEffect } from "react";
import AppRoutes from "./portals/routes";
import { useLockViewport } from "../shared/hooks/useLockViewport";
import "../shared/styles/portal.css";
import "../shared/styles/responsive.css";
import "../shared/styles/light.css";
import "./SafetySuperintendentPortal.css";

function SafetySuperintendentPortal() {
  useLockViewport();

  useEffect(() => {
    document.title = "DexCentral — Safety Superintendent Portal";
  }, []);

  return <AppRoutes />;
}

export default SafetySuperintendentPortal;
