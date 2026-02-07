import React from 'react';
import { DollarSign, Calendar, ClipboardList, MessageSquare, FileText, MoreVertical } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import EarningsChart from '../components/EarningsChart';
import RevenuePieChart from '../components/RevenuePieChart';
import { Table, Thead, Tbody, Tr, Th, Td, StatusBadge } from '../components/Table';
import './Dashboard.css';

const StatCard = ({ title, value, color, icon: Icon }) => (
    <div className={`stat-card border-l-${color}`}>
        <div className="stat-content">
            <div className="stat-text">
                <div className={`stat-title text-${color}`}>{title}</div>
                <div className="stat-value">{value}</div>
            </div>
            <div className="stat-icon">
                <Icon size={24} className={`text-gray-300`} />
            </div>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="dashboard-page">
            <div className="page-header">
                <h1 className="page-title">Dashboard</h1>
                <Button variant="primary" size="sm" icon={FileText}>Generate Report</Button>
            </div>

            <div className="grid-4">
                <StatCard
                    title="EARNINGS (MONTHLY)"
                    value="$40,000"
                    color="primary"
                    icon={Calendar}
                />
                <StatCard
                    title="EARNINGS (ANNUAL)"
                    value="$215,000"
                    color="success"
                    icon={DollarSign}
                />
                <StatCard
                    title="TASKS"
                    value="50%"
                    color="info"
                    icon={ClipboardList}
                />
                <StatCard
                    title="PENDING REQUESTS"
                    value="18"
                    color="warning"
                    icon={MessageSquare}
                />
            </div>

            <div className="grid-2-1">
                <Card title="Earnings Overview" className="chart-card">
                    <EarningsChart />
                </Card>

                <Card title="Revenue Sources" className="pie-card">
                    <RevenuePieChart />
                </Card>
            </div>

            <div className="grid-1">
                <Card title="Active Projects" actions={<Button size="sm" variant="ghost">View All</Button>}>
                    <Table>
                        <Thead>
                            <Tr>
                                <Th>Project Name</Th>
                                <Th>Manager</Th>
                                <Th>Due Date</Th>
                                <Th>Status</Th>
                                <Th>Progress</Th>
                                <Th align="right">Actions</Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                            <Tr>
                                <Td><strong>ISS Frontend Toolkit</strong></Td>
                                <Td>Alex Spradlin</Td>
                                <Td>Feb 15, 2026</Td>
                                <Td><StatusBadge status="In Progress" /></Td>
                                <Td>
                                    <div style={{ width: 100, height: 6, background: '#E5E7EB', borderRadius: 3 }}>
                                        <div style={{ width: '80%', height: '100%', background: '#4F46E5', borderRadius: 3 }}></div>
                                    </div>
                                </Td>
                                <Td align="right"><MoreVertical size={16} className="text-muted" /></Td>
                            </Tr>
                            <Tr>
                                <Td><strong>Data Migration V2</strong></Td>
                                <Td>Sarah Connor</Td>
                                <Td>Mar 01, 2026</Td>
                                <Td><StatusBadge status="Pending" /></Td>
                                <Td>
                                    <div style={{ width: 100, height: 6, background: '#E5E7EB', borderRadius: 3 }}>
                                        <div style={{ width: '20%', height: '100%', background: '#F59E0B', borderRadius: 3 }}></div>
                                    </div>
                                </Td>
                                <Td align="right"><MoreVertical size={16} className="text-muted" /></Td>
                            </Tr>
                            <Tr>
                                <Td><strong>Security Audit</strong></Td>
                                <Td>Douglas McGee</Td>
                                <Td>Jan 20, 2026</Td>
                                <Td><StatusBadge status="Completed" /></Td>
                                <Td>
                                    <div style={{ width: 100, height: 6, background: '#E5E7EB', borderRadius: 3 }}>
                                        <div style={{ width: '100%', height: '100%', background: '#10B981', borderRadius: 3 }}></div>
                                    </div>
                                </Td>
                                <Td align="right"><MoreVertical size={16} className="text-muted" /></Td>
                            </Tr>
                        </Tbody>
                    </Table>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
