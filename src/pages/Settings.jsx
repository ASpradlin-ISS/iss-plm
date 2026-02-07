import React from 'react';
import { Save, User, Bell, Shield, Globe } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import './Settings.css';

const Settings = () => {
    return (
        <div className="settings-page">
            <header className="page-header">
                <h1 className="page-title">System Settings</h1>
                <p className="text-muted">Manage your application preferences and system configuration.</p>
            </header>

            <div className="settings-grid">
                {/* General Settings */}
                <Card title="General Information" className="settings-card">
                    <div className="form-grid">
                        <Input label="Application Name" defaultValue="ISS Frontend Toolkit" />
                        <Input label="Support Email" type="email" defaultValue="support@iss.com" icon={User} />
                        <Input label="Language" defaultValue="English (US)" icon={Globe} />
                        <Input label="Timezone" defaultValue="Pacific Standard Time (PST)" />
                    </div>
                    <div className="card-footer-action">
                        <Button size="sm">Save Changes</Button>
                    </div>
                </Card>

                {/* Notification Settings */}
                <Card title="Notifications" className="settings-card">
                    <div className="settings-group">
                        <h4 className="group-title">Email Notifications</h4>
                        <div className="checkbox-row">
                            <input type="checkbox" id="notify-updates" defaultChecked />
                            <label htmlFor="notify-updates">Weekly product updates</label>
                        </div>
                        <div className="checkbox-row">
                            <input type="checkbox" id="notify-security" defaultChecked />
                            <label htmlFor="notify-security">Security alerts</label>
                        </div>
                    </div>
                    <div className="settings-group">
                        <h4 className="group-title">System Alerts</h4>
                        <div className="checkbox-row">
                            <input type="checkbox" id="alert-maintenance" />
                            <label htmlFor="alert-maintenance">Maintenance mode</label>
                        </div>
                    </div>
                    <div className="card-footer-action">
                        <Button variant="secondary" size="sm">Update Preferences</Button>
                    </div>
                </Card>

                {/* Security Settings */}
                <Card title="Security" className="settings-card full-width">
                    <div className="form-grid-3">
                        <Input label="Current Password" type="password" placeholder="••••••••" icon={Shield} />
                        <Input label="New Password" type="password" placeholder="••••••••" icon={Shield} />
                        <Input label="Confirm New Password" type="password" placeholder="••••••••" icon={Shield} />
                    </div>
                    <div className="card-footer-action">
                        <Button variant="danger" size="sm">Change Password</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Settings;
