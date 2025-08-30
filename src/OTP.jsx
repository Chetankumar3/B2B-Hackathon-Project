import React, { useState, useEffect } from 'react';
import { auth } from "./Firebase";
import { signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";

function OTP() {
    const [userOtp, setUserOtp] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [verificationID, setVerificationID] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                size: "invisible",
                callback: () => console.log("reCAPTCHA verified"),
                "expired-callback": () => console.log("reCAPTCHA expired"),
            });
        }
    }, []);

    const handleSendOtp = () => {
        if (!mobileNumber) {
            setError("Please enter a valid mobile number.");
            return;
        }

        signInWithPhoneNumber(auth, `+91${mobileNumber}`, window.recaptchaVerifier)
            .then((confirmationResult) => {
                setVerificationID(confirmationResult.verificationId);
                setError("");
            })
            .catch((error) => {
                setError(`Error sending OTP: ${error.message}`);
            });
    };

    const handleVerifyOtp = () => {
        if (!verificationID) {
            setError("OTP not sent. Please request OTP first.");
            return;
        }

        window.confirmationResult.confirm(userOtp)
            .then((result) => {
                console.log("User signed in successfully:", result.user);
                setError("OTP verified successfully!");
            })
            .catch(() => {
                setError("Invalid OTP. Please try again.");
            });
    };

    return (
        <div>
            <input 
                type="text" 
                value={mobileNumber} 
                onChange={(e) => setMobileNumber(e.target.value)} 
                placeholder="Enter mobile number" 
            />
            <button onClick={handleSendOtp}>Send OTP</button>
            <div id="recaptcha-container"></div>

            {verificationID && (
                <div>
                    <input 
                        type="text" 
                        value={userOtp} 
                        onChange={(e) => setUserOtp(e.target.value)} 
                        placeholder="Enter OTP" 
                    />
                    <button onClick={handleVerifyOtp}>Verify OTP</button>
                </div>
            )}

            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
}

export default OTP;