import { useState } from 'react';
import { useGoals } from '../context/GoalContext';
import { ChevronLeft, ChevronRight, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import GoalList from '../components/GoalList';
import AddGoalForm from '../components/AddGoalForm';
import { formatDate, getMonthName } from '../utils/dateUtils';

const Dashboard = () => {
    const { goals } = useGoals();
    const [activeTab, setActiveTab] = useState('day'); // 'day', 'month', 'year'
    const [currentDate, setCurrentDate] = useState(new Date());

    const handleDateChange = (direction) => {
        const newDate = new Date(currentDate);
        if (activeTab === 'day') {
            newDate.setDate(newDate.getDate() + direction);
        } else if (activeTab === 'month') {
            newDate.setMonth(newDate.getMonth() + direction);
        } else if (activeTab === 'year') {
            newDate.setFullYear(newDate.getFullYear() + direction);
        }
        setCurrentDate(newDate);
    };

    const resetToToday = () => setCurrentDate(new Date());

    const filteredGoals = goals.filter(goal => {
        if (goal.type !== activeTab) return false;

        if (activeTab === 'day') {
            return goal.date === currentDate.toISOString().split('T')[0];
        } else if (activeTab === 'month') {
            return goal.date === currentDate.toISOString().slice(0, 7);
        } else if (activeTab === 'year') {
            return goal.date === String(currentDate.getFullYear());
        }
        return false;
    });

    const getPeriodLabel = () => {
        if (activeTab === 'day') {
            return formatDate(currentDate);
        } else if (activeTab === 'month') {
            return `${getMonthName(currentDate.getMonth())} ${currentDate.getFullYear()}`;
        } else {
            return `${currentDate.getFullYear()}`;
        }
    };

    const formattedDateForAdd = () => {
        if (activeTab === 'day') return currentDate.toISOString().split('T')[0];
        if (activeTab === 'month') return currentDate.toISOString().slice(0, 7);
        return String(currentDate.getFullYear());
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            {/* Tabs */}
            <div className="tab-container">
                <button
                    onClick={() => setActiveTab('day')}
                    className={`tab-btn ${activeTab === 'day' ? 'active' : ''}`}
                >
                    <Calendar size={18} /> Daily
                </button>
                <button
                    onClick={() => setActiveTab('month')}
                    className={`tab-btn ${activeTab === 'month' ? 'active' : ''}`}
                >
                    <CalendarDays size={18} /> Monthly
                </button>
                <button
                    onClick={() => setActiveTab('year')}
                    className={`tab-btn ${activeTab === 'year' ? 'active' : ''}`}
                >
                    <CalendarRange size={18} /> Yearly
                </button>
            </div>

            {/* Date Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <button onClick={() => handleDateChange(-1)} className="btn-ghost" style={{ borderRadius: '50%', padding: '8px' }}>
                    <ChevronLeft size={28} />
                </button>

                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-text-main)' }}>{getPeriodLabel()}</h2>
                    <button onClick={resetToToday} style={{ fontSize: '14px', color: 'var(--color-primary)', background: 'transparent', marginTop: '4px', fontWeight: 500 }}>
                        Go to Today
                    </button>
                </div>

                <button onClick={() => handleDateChange(1)} className="btn-ghost" style={{ borderRadius: '50%', padding: '8px' }}>
                    <ChevronRight size={28} />
                </button>
            </div>

            {/* Content */}
            <div style={{ backgroundColor: '#F8FAFC', padding: '24px', borderRadius: 'var(--radius-lg)', minHeight: '400px', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
                <GoalList goals={filteredGoals} emptyMessage={`No goals set for this ${activeTab}. Time to set some!`} />
                <AddGoalForm type={activeTab} date={formattedDateForAdd()} />
            </div>
        </div>
    );
};

export default Dashboard;
