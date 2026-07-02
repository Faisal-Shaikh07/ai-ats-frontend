import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <h2>Header</h2>

      <div
        style={{
          display: "flex",
        }}
      >
        <div
          style={{
            width: "250px",
            borderRight: "1px solid #ddd",
            minHeight: "100vh",
          }}
        >
          Sidebar
        </div>

        <div
          style={{
            flex: 1,
            padding: "20px",
          }}
        >
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default MainLayout;