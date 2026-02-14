import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import './Input.css';

const Input = ({ label, type = 'text', value, onChange, placeholder, name, required = false, id }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div class="input-group">
            {label && <label htmlFor={id} class="input-label">{label}</label>}
            <div class="input-wrapper">
                <input
                    id={id}
                    type={inputType}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="custom-input"
                />
                {isPassword && (
                    <button
                        type="button"
                        className="toggle-password"
                        onClick={togglePassword}
                        tabIndex="-1"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                )}
            </div>
        </div>
    );
};

export default Input;
