import "./App.css";
import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LoadScript } from "@react-google-maps/api";
import ProtectedUserRoute from "./ProtectedUserRoute";
import Loader from "./components/Loader";
import {
  handleGetLoggedProfileAPI,
  handleErrorResetAndSuccess,
} from "./all_slices/userSlice";
const WelcomePage = lazy(() => import("./pages/WelcomePage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const SignupPage = lazy(() => import("./pages/SignupPage"));
const HomePageForUser = lazy(() => import("./pages/HomePageForUser"));
const HomePageForCaptain = lazy(() => import("./pages/HomePageForCaptain"));
const HomePageForAdmin = lazy(() => import("./pages/HomePageForAdmin"));
const CaptainSignUpPage = lazy(() => import("./pages/CaptainSignUpPage"));
function App() {
  const dispatch = useDispatch();
  const { errorstatusMessage } = useSelector((state) => state.userAllInfo);
  useEffect(() => {
    dispatch(handleGetLoggedProfileAPI());
  }, [dispatch]);

  useEffect(() => {
    if (errorstatusMessage) {
      dispatch(handleErrorResetAndSuccess());
    }
  }, [errorstatusMessage, dispatch]);

  return (
    <>
      <div className="h-screen w-screen">
        <LoadScript
          googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
          onLoad={() => console.log("Google Maps loaded")}
        >
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<Loader />}>
                  <WelcomePage />
                </Suspense>
              }
            />
            <Route
              path="/login"
              element={
                <Suspense fallback={<Loader />}>
                  <LoginPage />
                </Suspense>
              }
            />
            <Route
              path="/sign-up"
              element={
                <Suspense fallback={<Loader />}>
                  <SignupPage />
                </Suspense>
              }
            />
            <Route
              path="/sign-up-captain"
              element={
                <Suspense fallback={<Loader />}>
                  <CaptainSignUpPage />
                </Suspense>
              }
            />
            <Route
              path="/home"
              element={
                <Suspense fallback={<Loader />}>
                  <ProtectedUserRoute Component={HomePageForUser} name="User" />
                </Suspense>
              }
            />
            <Route
              path="/captain/home"
              element={
                <Suspense fallback={<Loader />}>
                  <ProtectedUserRoute
                    Component={HomePageForCaptain}
                    name="Captain"
                  />
                </Suspense>
              }
            />
            <Route
              path="/admin/home"
              element={
                <Suspense fallback={<Loader />}>
                  <ProtectedUserRoute
                    Component={HomePageForAdmin}
                    name="Admin"
                  />
                </Suspense>
              }
            />
          </Routes>
        </LoadScript>
      </div>
    </>
  );
}

export default App;
