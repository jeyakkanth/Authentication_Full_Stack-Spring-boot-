import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const UpdatePasswordPage = () => {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Update Password Form Data:', formData);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Update Password</h1>
                <p className="subtitle">Secure your account with a new password</p>

                <form onSubmit={handleSubmit}>
                    <Input
                        id="currentPassword"
                        label="Current Password"
                        type="password"
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handleChange}
                        placeholder="Enter current password"
                        required
                    />

                    <Input
                        id="newPassword"
                        label="New Password"
                        type="password"
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handleChange}
                        placeholder="Enter new password"
                        required
                    />

                    <Input
                        id="confirmNewPassword"
                        label="Confirm New Password"
                        type="password"
                        name="confirmNewPassword"
                        value={formData.confirmNewPassword}
                        onChange={handleChange}
                        placeholder="Confirm new password"
                        required
                    />

                    <Button type="submit">Update Password</Button>
                </form>

                <div className="form-footer">
                    <Link to="/">Back to Dashboard</Link>
                </div>
            </div>
        </div>
    );
};

export default UpdatePasswordPage;
