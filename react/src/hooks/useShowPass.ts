import { useState } from 'react';

// function to display the password entered by the user, and change de eye icon
export function useShowPass() {

    // initializes the input element type state as 'password'
    const [ inputType, setInputType ] = useState('password');

    // initializes the state to control the password visibility
    const [ showPassword, setShowPassword ] = useState(false);

    const toggleTextType = () => {

        // alter the input type state
        setInputType(prevType => (prevType === 'password') ? "text" : "password");

        // alter the visibility state
        setShowPassword(prevShow => !prevShow);
    };

    // reset the input type state to 'password'
    const resetPasswordType = () => {
        setInputType('password');
        setShowPassword(false);
    };

    return { inputType, showPassword, toggleTextType, resetPasswordType };
}