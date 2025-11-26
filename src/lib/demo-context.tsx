"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
    Agent, LogEntry, Workflow, Payment, Notification,
    INITIAL_AGENTS, INITIAL_LOGS, INITIAL_WORKFLOWS, INITIAL_PAYMENTS, INITIAL_NOTIFICATIONS
} from './demo-data';

interface User {
    name: string;
    email: string;
    role: string;
    avatar: string;
    bio: string;
}

interface Wallet {
    balance: number;
    address: string;
}

interface DemoContextType {
    user: User | null;
    wallet: Wallet;
    agents: Agent[];
    logs: LogEntry[];
    workflows: Workflow[];
    payments: Payment[];
    notifications: Notification[];
    login: (email: string) => void;
    logout: () => void;
    addFunds: (amount: number) => void;
    hireAgent: (agentId: string, task: string, budget: number) => void;
    releasePayment: (paymentId: string) => void;
    markNotificationRead: (id: string) => void;
    addLog: (log: LogEntry) => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

export const DemoProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [wallet, setWallet] = useState<Wallet>({ balance: 1240, address: 'addr1...' });
    const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
    const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
    const [workflows, setWorkflows] = useState<Workflow[]>(INITIAL_WORKFLOWS);
    const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
    const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
    const logIdCounter = React.useRef(1000);

    // Simulate live activity
    useEffect(() => {
        if (!user) return;

        const interval = setInterval(() => {
            // Randomly update progress of active agents
            setAgents(prev => prev.map(agent => {
                if (agent.status === 'Active' && agent.progress < 100) {
                    const newProgress = Math.min(100, agent.progress + Math.floor(Math.random() * 5));
                    return { ...agent, progress: newProgress };
                }
                return agent;
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, [user]);

    const login = React.useCallback((email: string) => {
        setUser({
            name: 'Admin User',
            email: email,
            role: 'Administrator',
            avatar: '/avatars/admin.png',
            bio: 'Project Manager at Masumi Network'
        });
    }, []);

    const logout = React.useCallback(() => {
        setUser(null);
        // Reset demo state on logout if desired, or keep it persistent for the session
    }, []);

    const addLog = React.useCallback((log: LogEntry) => {
        setLogs(prev => [log, ...prev]);
    }, []);

    const addFunds = React.useCallback((amount: number) => {
        setWallet(prev => ({ ...prev, balance: prev.balance + amount }));
        const newLog: LogEntry = {
            id: `log_${logIdCounter.current++}`,
            time: new Date().toLocaleTimeString(),
            relativeTime: 'Just now',
            agentName: 'System',
            level: 'info',
            message: `Wallet funded: +${amount} ADA`
        };
        setLogs(prev => [newLog, ...prev]);
    }, []);

    const hireAgent = React.useCallback((agentId: string, task: string, budget: number) => {
        setAgents(currentAgents => {
            const agent = currentAgents.find(a => a.id === agentId);
            if (!agent) return currentAgents;

            // Create pending payment
            const newPayment: Payment = {
                id: `p_${logIdCounter.current++}`,
                agentName: agent.name,
                amount: budget,
                status: 'Pending',
                time: 'Just now',
                workflowRef: 'New Task'
            };
            setPayments(prev => [newPayment, ...prev]);

            // Add log
            const newLog: LogEntry = {
                id: `log_${logIdCounter.current++}`,
                time: new Date().toLocaleTimeString(),
                relativeTime: 'Just now',
                agentName: 'Orchestrator',
                level: 'info',
                message: `Hired ${agent.name} for task: ${task}`
            };
            setLogs(prev => [newLog, ...prev]);

            return currentAgents;
        });
    }, []);

    const releasePayment = React.useCallback((paymentId: string) => {
        setPayments(prev => {
            const payment = prev.find(p => p.id === paymentId);
            if (!payment) return prev;

            // Generate random hash once
            const txHash = '0x' + Math.random().toString(16).slice(2, 10);

            setWallet(w => ({ ...w, balance: w.balance - payment.amount }));

            const newLog: LogEntry = {
                id: `log_${logIdCounter.current++}`,
                time: new Date().toLocaleTimeString(),
                relativeTime: 'Just now',
                agentName: 'Orchestrator',
                level: 'success',
                message: `Payment released: ${payment.amount} ADA to ${payment.agentName}`,
                txHash: txHash
            };
            setLogs(l => [newLog, ...l]);

            return prev.map(p => {
                if (p.id === paymentId) {
                    return { ...p, status: 'Completed' as const, txHash };
                }
                return p;
            });
        });
    }, []);

    const markNotificationRead = React.useCallback((id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    }, []);

    return (
        <DemoContext.Provider value={{
            user, wallet, agents, logs, workflows, payments, notifications,
            login, logout, addFunds, hireAgent, releasePayment, markNotificationRead, addLog
        }}>
            {children}
        </DemoContext.Provider>
    );
};

export const useDemo = () => {
    const context = useContext(DemoContext);
    if (context === undefined) {
        throw new Error('useDemo must be used within a DemoProvider');
    }
    return context;
};
