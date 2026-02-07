import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Lock, Layout } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './Pages.css';

const Pages = () => {
    return (
        <div className="pages-index">
            <header className="page-header">
                <h1 className="page-title">Pages & Templates</h1>
                <p className="text-muted">Pre-built page layouts to speed up development.</p>
            </header>

            <div className="pages-grid">
                <Card title="Authentication" className="page-card">
                    <div className="page-icon">
                        <Lock size={32} />
                    </div>
                    <p className="page-desc">
                        Full-screen login page with form validation and responsive design.
                        Completely separate from the dashboard layout.
                    </p>
                    <div className="page-actions">
                        <Link to="/login" target="_blank">
                            <Button variant="secondary" size="sm" fullWidth>View Template</Button>
                        </Link>
                    </div>
                </Card>

                <Card title="Blank Starter" className="page-card">
                    <div className="page-icon">
                        <FileText size={32} />
                    </div>
                    <p className="page-desc">
                        Minimal starter page with title and card container, ready for your custom content.
                    </p>
                    <div className="page-actions">
                        <Link to="/pages/blank">
                            <Button variant="secondary" size="sm" fullWidth>View Template</Button>
                        </Link>
                    </div>
                </Card>

                <Card title="Dashboard" className="page-card">
                    <div className="page-icon">
                        <Layout size={32} />
                    </div>
                    <p className="page-desc">
                        The main landing page with statistics cards and grid layout examples.
                    </p>
                    <div className="page-actions">
                        <Link to="/">
                            <Button variant="secondary" size="sm" fullWidth>View Template</Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Pages;
