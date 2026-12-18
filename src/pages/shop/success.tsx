import { Navigate, useLocation } from "react-router-dom";

export default function ArchivedShopPage() {
  const { search } = useLocation();
  return <Navigate to={"/shop/track" + search} replace />;
}
