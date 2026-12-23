import { Outlet } from "react-router-dom";

const Layout = () => {
  return ( 
    <div className="layout min-h-screen bg-gradient-to-br from-[#07090D] via-[#101B22] to-[#123D46]">
      <div className="container mx-auto h-full flex flex-col justify-center items-center">
        <Outlet />
      </div>
    </div>
  );
}
 
export default Layout;