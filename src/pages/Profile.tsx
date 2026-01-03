import { FunctionComponent, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logout } from "../store/slice/authSlice";
import Sidebar from "../components/Common/Sidebar";
import Title from "../components/Common/Title";
import Footer from "../components/Footer/Footer";
import ProfileImage from "../components/Profile/ProfileImage";
import { ToastContainer } from "react-toastify";
import axios from "../shared/axios";

// Simplified Profile for Neo4j Auth
const Profile: FunctionComponent = () => {
  const [isSidebarActive, setIsSidebarActive] = useState(false);
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();

  return (
    <>
      <Title value="Profile | MoonRecs" />
      <ToastContainer />

      <div className="flex md:hidden justify-between items-center px-5 my-5">
        <Link to="/" className="flex gap-2 items-center">
          <LazyLoadImage
            src="/logo.png"
            className="h-10 w-10 rounded-full object-cover"
          />
          <p className="text-xl text-white font-medium tracking-wider uppercase">
            Moon<span className="text-primary">Recs</span>
          </p>
        </Link>
        <button onClick={() => setIsSidebarActive((prev) => !prev)}>
          <GiHamburgerMenu size={25} />
        </button>
      </div>

      <div className="flex min-h-screen">
        <Sidebar
          onCloseSidebar={() => setIsSidebarActive(false)}
          isSidebarActive={isSidebarActive}
        />
        <div className="flex-grow pt-7 md:pl-10 px-3">
          <div className="pb-4 border-b border-dark-lighten-2">
            <h1 className="text-[35px] text-white font-semibold uppercase">
              Account settings
            </h1>
          </div>
          <div className="flex flex-col-reverse md:flex-row gap-8 md:gap-0 mt-10">
            <div className="flex-grow">
              <p className="text-white text-xl font-medium mb-3">
                User Information
              </p>
              <div className="flex flex-col gap-4 max-w-[500px]">
                <div className="bg-dark-lighten p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Display Name</p>
                  <p className="text-white text-lg">{user?.displayName || "N/A"}</p>
                </div>
                <div className="bg-dark-lighten p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white text-lg">{user?.email || "N/A"}</p>
                </div>
                <div className="bg-dark-lighten p-4 rounded-lg">
                  <p className="text-gray-400 text-sm">User ID</p>
                  <p className="text-white text-sm font-mono">{user?.uid || "N/A"}</p>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => dispatch(logout())}
                    className="px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition"
                  >
                    Sign Out
                  </button>
                  <button
                    onClick={async () => {
                      if (!window.confirm("Reset genre preferences?")) return;
                      try {
                        await axios.delete('/user/genres');
                        window.location.reload();
                      } catch (e) { alert("Failed to reset"); }
                    }}
                    className="px-6 py-3 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition"
                  >
                    Reset Preferences
                  </button>
                </div>
              </div>
            </div>
            {/* <ProfileImage /> */}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
