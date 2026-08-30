import React, { useState } from 'react';
import PropTypes from 'prop-types';

export default function TextForm(props) {

    const [text, setText] = useState('');

    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase", "success");
    };

    const handleLowClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to lowercase", "success");
    };

    const handleClearClick = () => {
        let newText = '';
        setText(newText);
    };

    const handleCopy = () => {
        var text = document.getElementById("myBox");
        text.select();
        // text.setSelectionRange(0, 999);
        navigator.clipboard.writeText(text.value);
        document.getSelection().removeAllRanges();
    };

    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
    };

    const handleOnChange = (event) => {
        setText(event.target.value);
    };

    // Calculate word count cleanly
    const wordCount = text.split(" ").filter((element) => { return element.length !== 0 }).length;

    return (
        <>
            <div className="container" style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
                <h2 className='mb-2'>{props.heading}</h2>
                <div className="mb-3">
                    <textarea 
                        className="form-control" value={text} onChange={handleOnChange} 
                        style={{ backgroundColor: props.mode === 'light' ? 'white' : '#7676766f', color: props.mode === 'light' ? 'black' : 'white' }} 
                        id="myBox" rows="8"></textarea>
                </div>
                <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to Uppercase</button>
                <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleLowClick}>Convert to Lowercase</button>
                <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleClearClick}>Clear Text</button>
                <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy Text</button>
                <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
            </div>
            <div className="container my-3" style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
                <h3>Your text summary</h3>
                {/* <p>{wordCount} words and {text.length} characters</p> */}
                <p>{text.split(" ").filter((element) => { return element.length !== 0 }).length} words and {text.length} characters</p>
                <p>{0.008 * text.split(" ").filter((element) => { return element.length !== 0 }).length} Minutes read</p>
                <h2>Preview</h2>
                <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
            </div>
        </>
    );
}

TextForm.propTypes = {
    heading: PropTypes.string
};

TextForm.defaultProps = {
    heading: 'Set heading here'
};