import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import NotFound from "./pages/NotFound";
function ProtectedUserRoute(props) {
  const { authStatus, userInfo } = useSelector((state) => state.userAllInfo);
  const Navigate = useNavigate();
  const { Component, name } = props;
  React.useEffect(() => {
    if (!authStatus) {
      Navigate("/");
    }
  }, [authStatus, Navigate]);
  return (
    <>{userInfo && userInfo.role === name ? <Component /> : <NotFound />}</>
  );
}

export default ProtectedUserRoute;
