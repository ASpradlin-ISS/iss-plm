import React from 'react';
import Card from '../components/Card';

const Blank = () => {
    return (
        <div className="blank-page">
            <h1 className="text-2xl font-bold mb-6 text-main">Blank Page</h1>

            <Card title="Start Building">
                <p className="text-muted">
                    This is a blank page layout. You can use this as a starting point for creating new features.
                </p>
            </Card>
        </div>
    );
};

export default Blank;
