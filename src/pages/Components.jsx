import React from 'react';
import { Mail, Shield, AlertTriangle, CheckCircle, Search } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import './Components.css';

const ComponentsPage = () => {
    return (
        <div className="components-page">
            <header className="page-header">
                <h1 className="page-title">UI Components</h1>
                <p className="text-muted">Standard atoms for building ISS interfaces.</p>
            </header>

            <div className="components-grid">
                {/* Buttons Section */}
                <Card title="Buttons" className="component-section">
                    <div className="demo-group">
                        <h4 className="demo-title">Variants</h4>
                        <div className="btn-row">
                            <Button variant="primary">Primary</Button>
                            <Button variant="secondary">Secondary</Button>
                            <Button variant="success">Success</Button>
                            <Button variant="danger">Danger</Button>
                            <Button variant="warning">Warning</Button>
                            <Button variant="info">Info</Button>
                            <Button variant="ghost">Ghost</Button>
                            <Button variant="link">Link</Button>
                        </div>
                    </div>

                    <div className="demo-group">
                        <h4 className="demo-title">Sizes</h4>
                        <div className="btn-row items-center">
                            <Button size="sm">Small</Button>
                            <Button size="md">Medium</Button>
                            <Button size="lg">Large</Button>
                        </div>
                    </div>

                    <div className="demo-group">
                        <h4 className="demo-title">States</h4>
                        <div className="btn-row">
                            <Button disabled>Disabled</Button>
                            <Button isLoading>Loading</Button>
                        </div>
                    </div>
                </Card>

                {/* Inputs Section */}
                <Card title="Inputs" className="component-section">
                    <div className="input-grid">
                        <Input label="Standard Input" placeholder="Type something..." />

                        <Input
                            label="With Icon"
                            placeholder="Search..."
                            icon={Search}
                        />

                        <Input
                            label="With Error"
                            placeholder="Invalid input"
                            error="This field is required"
                            icon={AlertTriangle}
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            icon={Shield}
                        />
                    </div>
                </Card>

                {/* Cards Section */}
                <Card title="Card Component" className="component-section">
                    <p className="mb-4">Cards are the main containers for content.</p>
                    <div className="card-demo-row">
                        <Card title="Simple Card">
                            <p>This is a basic card body.</p>
                        </Card>
                        <Card title="Card with Actions" actions={<Button size="sm">Action</Button>}>
                            <p>This card has an action button in the header.</p>
                        </Card>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ComponentsPage;
