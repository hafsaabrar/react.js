import './App.css';
import Alert from './components/Alert';
import About from './components/About';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import React, { useState } from 'react';
// Sahi import: "react-router" ki jagah "react-router-dom" use karein
import { createBrowserRouter, RouterProvider } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light'); // darkmode enabled or not
  const [alert, setAlert] = useState(null);
  
  const showAlert = (message, type) => {
    setAlert({
       msg: message,
       type: type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleDarkMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#002f69';
      showAlert("Dark mode has been enabled", "primary");
      document.title = 'textUtils - Dark Mode';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "light");
      document.title = 'textUtils - Light Mode';
    }
  };

  const toggleSuccessMode = () => {
    if (mode !== 'green') {
      setMode('green');
      document.body.style.backgroundColor = '#0a3821';
      showAlert("Success mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "light");
    }
  };

  const toggleDangerMode = () => {
    if (mode !== 'danger') {
      setMode('danger');
      document.body.style.backgroundColor = '#67001a';
      showAlert("Danger mode has been enabled", "danger");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "light");
    }
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar title="TextUtils" mode={mode} toggleDarkMode={toggleDarkMode} toggleSuccessMode={toggleSuccessMode} toggleDangerMode={toggleDangerMode} />
          <Alert alert={alert} />
          <div className="container my-3">
            <Textform showAlert={showAlert} heading="Enter the text to analyze below" mode={mode} />
          </div>
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          <Navbar title="TextUtils" mode={mode} toggleDarkMode={toggleDarkMode} toggleSuccessMode={toggleSuccessMode} toggleDangerMode={toggleDangerMode} />
          <Alert alert={alert} />
          <div className="container my-3">
            <About />
          </div>
        </>
      ),
    },
  ]);

  return (
    <RouterProvider router={router} />
  );
}

export default App;