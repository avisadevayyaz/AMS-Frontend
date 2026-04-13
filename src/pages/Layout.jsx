import Confirm from "../components/common/ConfirmModel/Confirm";
import TabToTop from "../components/common/tabtotop/tabtotop";
import Switcher from "../components/common/switcher/switcher";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Sidebar from "../components/common/sidebar/sidebar";
import Footer from "../components/common/footer/footer";
import Header from "../components/common/header/header";
import Loader from "../components/common/loader/loader";
import { Fragment, useEffect, useState } from "react";
import { Provider, useDispatch } from "react-redux";
import { logout } from "./Login/redux/action";
import { Outlet } from "react-router-dom";
import store from "../redux/store";

function Layout() {

  const [showConfirmModal, setSshowConfirmModal] = useState(false);
  const [MyclassName, setMyClass] = useState("");
  const [loader, setLoader] = useState(false);
  const dispatch = useDispatch();

  const Bodyclickk = () => {
    if (localStorage.getItem("ynexverticalstyles") == "icontext") {
      setMyClass("");
    }
  };

  const [isLoading, setIsLoading] = useState(
    localStorage.ynexloaderdisable != "disable"
  );

  const handleLogOut = () => {
    setSshowConfirmModal(true);
  };

  const confirmLogout = () => {
    setLoader(true);
    setTimeout(() => {
      dispatch(logout());
      setLoader(false);
      setSshowConfirmModal(false);
    }, 1000);
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  return (
    <Fragment>
      {isLoading && <Loader></Loader>}
      <Provider store={store}>
        <HelmetProvider>
          <Helmet
            htmlAttributes={{
              lang: "en",
              dir: "ltr",
              "data-menu-styles": "dark",
              "data-theme-mode": "light",
              "data-nav-layout": "vertical",
              "data-header-styles": "light",
              "data-vertical-style": "overlay",
              "data-loader": "disable",
              "data-icon-text": MyclassName,
            }}
          />
          <Switcher />
          <div className="page">
            <Header logout={handleLogOut} />
            <Sidebar />
            <div className="main-content app-content" onClick={Bodyclickk}>
              <div className="container-fluid">
                <Outlet />
              </div>
            </div>
            <Footer />
          </div>
          <TabToTop />
        </HelmetProvider>
      </Provider>

      <Confirm
        handleCloseModal={() => setSshowConfirmModal(false)}
        description="Are you sure you want to log out?"
        handleConfirm={confirmLogout}
        showModal={showConfirmModal}
        title="Confirm Logout"
        loader={loader}
      />
    </Fragment>
  );
}

export default Layout;
