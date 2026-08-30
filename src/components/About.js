import React from 'react';
import PropTypes from 'prop-types';

const About = (props) => {
  // Mode ke mutabiq Accordion items ka inner background color
  const getStyle = () => {
    switch (props.mode) {
      case 'dark':
        return {
          color: 'white',
          backgroundColor: '#00204a', // Darker blue box (Blue theme ke liye)
          border: '1px solid #001533'
        };
      case 'green':
        return {
          color: 'white',
          backgroundColor: '#072717', // Darker green box (Green background ke upar highlight hone ke liye)
          border: '1px solid #04180e'
        };
      case 'danger':
        return {
          color: 'white',
          backgroundColor: '#470012', // Darker red box (Red theme ke liye)
          border: '1px solid #2e000c'
        };
      default: // 'light' mode
        return {
          color: '#042743',
          backgroundColor: 'white',
          border: '1px solid #dee2e6'
        };
    }
  };

  const myStyle = getStyle();

  return (
    <div className="container my-3" style={{ color: props.mode === 'light' ? '#042743' : 'white' }}>
      <h2>About Us</h2>
      <div className="accordion" id="accordionExample">
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              style={myStyle}
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne">
              <strong>Analyze Your Text</strong>
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils gives you a way to analyze your text quickly and efficiently. Be it word count, character count or reading time.
            </div>
          </div>
        </div>
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo">
              <strong>Free to Use</strong>
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils is a free character counter tool that provides instant character count & word count statistics for a given text.
            </div>
          </div>
        </div>
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              style={myStyle}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree">
              <strong>Browser Compatible</strong>
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              This word counter software works in any web browsers such as Chrome, Firefox, Internet Explorer, Safari, Opera.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

About.propTypes = {
  mode: PropTypes.string,
};

About.defaultProps = {
  mode: 'light',
};

export default About;