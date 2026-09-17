import { Navigate } from "react-router-dom";
import useUser from "../Hooks/useUser";

const PublicRoute = ({ children }) => {
  const { user, loading } = useUser();

  if (loading) {
    return (
      <>
        <style>{`
          .public-route-loader {
            width: 100%;
            min-height: 60vh;

            display: flex;
            align-items: center;
            justify-content: center;

            background: #f9fafb;
          }

          .public-route-loader .loader {
            width: 40px;
            height: 40px;

            --c: no-repeat linear-gradient(#498520 0 0);

            background:
              var(--c),
              var(--c),
              var(--c),
              var(--c);

            background-size: 21px 21px;

            animation: publicRouteLoader
              1.5s infinite cubic-bezier(0.3, 1, 0, 1);
          }

          @keyframes publicRouteLoader {
            0% {
              background-position:
                0 0,
                100% 0,
                100% 100%,
                0 100%;
            }

            33% {
              background-position:
                0 0,
                100% 0,
                100% 100%,
                0 100%;

              width: 60px;
              height: 60px;
            }

            66% {
              background-position:
                100% 0,
                100% 100%,
                0 100%,
                0 0;

              width: 60px;
              height: 60px;
            }

            100% {
              background-position:
                100% 0,
                100% 100%,
                0 100%,
                0 0;
            }
          }

          @media (max-width: 640px) {
            .public-route-loader {
              min-height: 50vh;
            }

            .public-route-loader .loader {
              width: 36px;
              height: 36px;
              background-size: 19px 19px;
            }
          }
        `}</style>

        <div className="public-route-loader">
          <div className="loader"></div>
        </div>
      </>
    );
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicRoute;
