import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from '../App';

// App is already inside a Router in some generated variants — but the
// standard Plorpy shape exports a bare component, so wrap it here.
createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
);
