import React, { forwardRef, useId } from 'react';
import './Input.css';

const Input = forwardRef(({
    label,
    error,
    icon: Icon,
    className = '',
    fullWidth = false,
    id,
    type = 'text',
    ...props
}, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
        <div className={`input-group ${fullWidth ? 'full-width' : ''} ${className}`}>
            {label && <label htmlFor={inputId} className="input-label">{label}</label>}
            <div className="input-wrapper">
                {Icon && <Icon className="input-icon" size={18} />}
                <input
                    id={inputId}
                    ref={ref}
                    type={type}
                    className={`input-field ${Icon ? 'with-icon' : ''} ${error ? 'has-error' : ''}`}
                    {...props}
                />
            </div>
            {error && <span className="input-error">{error}</span>}
        </div>
    )
});

export default Input;
