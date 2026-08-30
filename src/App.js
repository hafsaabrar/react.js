import './App.css';
import Alert from './components/Alert';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/Textform';
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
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

  const toggleDarkMode = (cls) => {
    console.log(cls)
    document.body.classList.add('bg'+ cls)
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#002f69';
      showAlert("Dark mode has been enabled", "primary");
      // document.title = 'textUtils - Dark Mode';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled", "light");
      // document.title = 'textUtils - Light Mode';
    }
  };

  const toggleSuccessMode = () => {
    if (mode !== 'green') {
      setMode('green');
      document.body.style.backgroundColor = '#0a3821';
      // showAlert("Success mode has been enabled", "success");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      // showAlert("Light mode has been enabled", "light");
    }
  };

  const toggleDangerMode = () => {
    if (mode !== 'danger') {
      setMode('danger');
      document.body.style.backgroundColor = '#67001a';
      // showAlert("Danger mode has been enabled", "danger");
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      // showAlert("Light mode has been enabled", "light");
    }
  };

  return (
    <Router>
      <Navbar 
        title="TextUtils" 
        mode={mode} 
        toggleDarkMode={toggleDarkMode} 
        toggleSuccessMode={toggleSuccessMode} 
        toggleDangerMode={toggleDangerMode} 
      />
      <Alert alert={alert} />
      <div className="container my-3">
        <Routes>
          <Route 
            exact 
            path="/" 
            element={<TextForm showAlert={showAlert} heading="Try TextUtils - Word Counter, Character Counter, Remove extra Spaces" mode={mode} />} 
          />
          <Route 
            exact 
            path="/about" 
            element={<About mode={mode} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;