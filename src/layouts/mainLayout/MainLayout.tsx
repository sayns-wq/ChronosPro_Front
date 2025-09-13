import React from "react";
import "./MainLayout.scss";

interface MainLayoutProps {
  children?: React.ReactNode;
}
const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div>
      <div className="parent">
        <div className="leftMenu"> </div>
        <div className="mainContent"> </div>
      </div>
    </div>
  );
};

export default MainLayout;
