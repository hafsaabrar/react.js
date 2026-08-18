import React, {useState} from 'react'
import PropTypes, { element } from 'prop-types';

export default function TextForm(props) {
    const [text, setText] = useState('');
    
     const handleUpClick = () =>{
        // console.log("Uppercase was clicked: " + text);
         let newText = text.toUpperCase();
         setText (newText)
         props.showAlert("Converted to uppercase", "success");
     }

      const handleLowClick = () =>{
        // console.log("Lowercase was clicked: " + text);
         let newText = text.toLowerCase();
         setText (newText)
         props.showAlert("Converted to lowercase", "success");
     }

     const handleClearClick = () =>{
        // console.log("Clear was clicked: " + text);
         let newText = '';
         setText (newText)
     }

     const handleCopy = () =>{
        // console.log("I am Copied);
         var text = document.getElementById("myBox");
         text.select();
         text.setSelectionRange(0,999);
         navigator.clipboard.writeText(text.value);
     }

      const handleExtraSpaces = () =>{
        // console.log("space);
         let newText = text.split(/[ ]+/);
         setText(newText.join(" "))
     }

    const handleOnChange = (event) =>{
       // console.log("On change");
        setText (event.target.value)
    }
    const wordCount = text.split(/\s+/).filter((element) => {return element.length !== 0}).length;
    //text = "new text"; //wrong way to change the state
    //setText("new text"); //correct way to change the state
    return (
        <>
        <div className="container" style={{color:props.mode==='light'?'black':'white'}}>
      <h1>{props.heading}</h1>
<div className="mb-3">
  <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='light'?'white':'#212529', color:props.mode==='light'?'black':'white'}} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Uppercase</button> 
<button className="btn btn-primary mx-1" onClick={handleLowClick}>Convert to Lowercase</button>
<button className="btn btn-primary mx-1" onClick={handleClearClick}>Clear Text</button>
<button className="btn btn-primary mx-1" onClick={handleCopy}>Copy Text</button>
<button className="btn btn-primary mx-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
    </div>
    <div className="container my-3" style={{color:props.mode==='light'?'black':'white'}}>
        <h2>Your text summary</h2>
        <p>{wordCount} words and {text.length} characters</p>
        <p>0.008 * {wordCount} Minutes read</p>
    <h2>Preview</h2>
    <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
    )
}

TextForm.propTypes = {
    heading: PropTypes.string
};
TextForm.defaultProps = {
    heading: 'Set heading here'
};