import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';
import './index.css';

/**
 * Entry Point — where React mounts into the DOM.
 *
 * <Provider store={store}>
 *   Makes the Redux store available to ALL child components.
 *   Any component can now use useSelector/useDispatch.
 *
 * <React.StrictMode>
 *   Development helper that warns about potential problems.
 *   Has no effect in production builds.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
