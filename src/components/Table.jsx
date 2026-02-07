import React from 'react';
import './Table.css';

export const Table = ({ children, className = '', ...props }) => (
    <div className={`table-container ${className}`}>
        <table className="data-table" {...props}>
            {children}
        </table>
    </div>
);

export const Thead = ({ children, ...props }) => (
    <thead className="table-head" {...props}>{children}</thead>
);

export const Tbody = ({ children, ...props }) => (
    <tbody className="table-body" {...props}>{children}</tbody>
);

export const Tr = ({ children, ...props }) => (
    <tr className="table-row" {...props}>{children}</tr>
);

export const Th = ({ children, align = 'left', ...props }) => (
    <th className={`table-header-cell align-${align}`} {...props}>{children}</th>
);

export const Td = ({ children, align = 'left', className = '', ...props }) => (
    <td className={`table-cell align-${align} ${className}`} {...props}>{children}</td>
);

// Optional: Status Badge helper for tables
export const StatusBadge = ({ status }) => {
    const getStatusColor = (s) => {
        switch (s.toLowerCase()) {
            case 'completed': return 'success';
            case 'in progress': return 'info';
            case 'pending': return 'warning';
            case 'cancelled': return 'danger';
            default: return 'secondary';
        }
    };

    return (
        <span className={`status-badge status-${getStatusColor(status)}`}>
            {status}
        </span>
    );
};
