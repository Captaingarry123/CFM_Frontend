import { Navigate, Route, Routes } from "react-router-dom";
import PortalLayout from "../components/PortalLayout";
import NotFoundPage from "../pages/NotFoundPage";
import { pages } from "../pages/screens";
import { DEFAULT_PAGE_ID } from "../shared/navigation";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PortalLayout />}>
        <Route index element={<Navigate to={DEFAULT_PAGE_ID} replace />} />
        {Object.entries(pages).map(([id, Page]) => (
          <Route key={id} path={id} element={<Page />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="*" element={<Navigate to={DEFAULT_PAGE_ID} replace />} />
    </Routes>
  );
}
