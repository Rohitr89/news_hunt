import React from 'react';
// import PropTypes from 'prop-types';

const propTypes = {};
const defaultProps = {};


    
const About = () => {
    
    return (
    <div >
        <h2 className="hash" >About Us</h2>
        <div className="accordion accordion-flush" id="accordionFlushExample">
            <div className="accordion-item"  >
                <h2 className="accordion-header" id="flush-headingOne">
                <button className="accordion-button collapsed"   type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                    Analyze Your Text
                </button>
                </h2>
                <div id="flush-collapseOne" className="accordion-collapse collapse" aria-labelledby="flush-headingOne" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body">In react Utils you can analize your text and its a word counter</div>
                </div>
            </div>
            <div className="accordion-item" >
                <h2 className="accordion-header" id="flush-headingTwo">
                <button className="accordion-button collapsed"   type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                    Free to use
                </button>
                </h2>
                <div id="flush-collapseTwo" className="accordion-collapse collapse" aria-labelledby="flush-headingTwo" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body">This application is free to use . anyone can use it.</div>
                </div>
            </div>
            <div className="accordion-item"  >
                <h2 className="accordion-header" id="flush-headingThree">
                <button className="accordion-button collapsed"   type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                    Browser Compatible
                </button>
                </h2>
                <div id="flush-collapseThree" className="accordion-collapse collapse" aria-labelledby="flush-headingThree" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body">It comes with browser Compatiblities. So use can use it in any browser.It is easy to use.</div>
                </div>
            </div>
        </div>
        
    </div>
    );
}

About.propTypes = propTypes;
About.defaultProps = defaultProps;
export default About;