import React from "react";
import PropTypes from 'prop-types'

class Student extends React.Component{
    static defaultProps = {
        //fnm:
        lnm: "NO last name",
        result: "NO result",
        city: "Toronto"
    }

    constructor(props){
        super(props)
    }

    render(){
        return (
            <>
                <h1>Welcome to Fullstack Development - I</h1>
                <h2>React JS Programming Week09 Lab exercise</h2>
                {/* <p>{JSON.stringify(this.props)}</p> */}
                <h3>StudentID: {this.props.sid}</h3>
                <h3>{this.props.fnm} {this.props.lnm}</h3>
                <h3>{this.props.city}</h3>
                {/* <p>Student First Name: {this.props.fnm}</p>
                <p>Student Last Name: {this.props.lnm}</p>
                <p>Student Result: {this.props.result}</p> */}
            </>
        )
    }


}

Student.propTypes = {
    sid:PropTypes.number,
    fnm: PropTypes.string.isRequired,
    lnm: PropTypes.string.isRequired,
    result: PropTypes.string.isRequired,
    city: PropTypes.string,
}

export default Student