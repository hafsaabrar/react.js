import React from 'react';
import PropTypes from 'prop-types';
import { Link } from "react-router-dom";

const Navbar = (props) => {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode === 'light' ? 'light' : 'dark'} bg-${props.mode}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" 
        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
          </ul>
          <div className="d-flex">
            <div className="bg-primary rounded mx-2" onClick={()=>{props.toggleDarkMode('primary')}} 
            style={{height: '30px', width:'30px',cursor:'pointer'}}></div>
            <div className="bg-success rounded mx-2" onClick={()=>{props.toggleSuccessMode('success')}} 
            style={{height: '30px', width:'30px',cursor:'pointer'}}></div>
            <div className="bg-danger rounded mx-2" onClick={()=>{props.toggleDangerMode('danger')}} 
            style={{height: '30px', width:'30px',cursor:'pointer'}}></div>
          </div>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className="btn btn-outline-primary" type="submit">Search</button>
          </form>
          
          {/* Dark Mode Switch */}
          {/* <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'} ms-3`}>
            <input className="form-check-input" onClick={()=>{props.toggleDarkMode(null)}} type="checkbox" role="switch" id="darkModeSwitch"/>
            <label className="form-check-label" htmlFor="darkModeSwitch">Enable DarkMode</label>
          </div> */}

          {/* Success Mode Switch */}
          {/* <div className={`form-check form-switch text-${props.mode === 'light' ? 'success' : 'light'} ms-3`}>
            <input className="form-check-input" onClick={()=>{props.toggleSuccessMode(null)}} type="checkbox" role="switch" id="successModeSwitch"/>
            <label className="form-check-label" htmlFor="successModeSwitch">Enable SuccessMode</label>
          </div> */}

          {/* Danger Mode Switch */}
          {/* <div className={`form-check form-switch text-${props.mode === 'light' ? 'danger' : 'light'} ms-3`}>
            <input className="form-check-input" onClick={()=>{props.toggleDangerMode(null)}} type="checkbox" role="switch" id="dangerModeSwitch"/>
            <label className="form-check-label" htmlFor="dangerModeSwitch">Toggle Mode</label>
          </div> */}
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string,
  aboutText: PropTypes.string,
  mode: PropTypes.string,
  toggleDarkMode: PropTypes.func,
  toggleSuccessMode: PropTypes.func,
  toggleDangerMode: PropTypes.func
};

Navbar.defaultProps = {
  title: 'Set title here',
  aboutText: 'About',
};

export default Navbar;