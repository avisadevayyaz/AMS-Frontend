import { PersistGate } from "redux-persist/integration/react";
import Loader from "./components/common/loader/loader.jsx";
import store, { persistor } from "./redux/store.jsx";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import React from "react";
import "./index.scss";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <React.Fragment>
      <BrowserRouter>
        <React.Suspense fallback={<Loader />}>
          {/* <AppRoutes /> */}
          <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
            <AppRoutes />
          </PersistGate>
        </React.Suspense>
      </BrowserRouter>
    </React.Fragment>
  </Provider>
);
