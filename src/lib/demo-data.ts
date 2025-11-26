
export interface Agent {
    id: string;
    name: string;
    avatar: string;
    skills: string[];
    reputation: number;
    rate: number;
    status: 'Active' | 'Idle' | 'Busy';
    progress: number;
    liveStatus: string;
    lastActive: string;
    history: { task: string; date: string; result: string }[];
}

export interface LogEntry {
    id: string;
    time: string;
    relativeTime: string;
    agentName: string;
    level: 'info' | 'success' | 'warning' | 'error';
    message: string;
    details?: string;
    txHash?: string;
    workflowId?: string;
}

export interface WorkflowStep {
    id: string;
    title: string;
    agentId: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    progress: number;
    resultHash?: string;
}

export interface Workflow {
    id: string;
    name: string;
    owner: string;
    status: 'Running' | 'Completed' | 'Paused' | 'Failed';
    progress: number;
    lastUpdate: string;
    steps: WorkflowStep[];
}

export interface Payment {
    id: string;
    agentName: string;
    amount: number;
    status: 'Pending' | 'Released' | 'Completed' | 'Failed';
    time: string;
    workflowRef: string;
    txHash?: string;
}

export interface Notification {
    id: string;
    message: string;
    agentName?: string;
    time: string;
    read: boolean;
    type: 'payment' | 'task' | 'system';
}

export const INITIAL_AGENTS: Agent[] = [
    {
        id: 'ag_1',
        name: 'Copywriter Agent',
        avatar: '/avatars/copywriter.png',
        skills: ['writing', 'ads', 'branding'],
        reputation: 4.8,
        rate: 12,
        status: 'Active',
        progress: 72,
        liveStatus: 'Generating draft ad copy',
        lastActive: '2 mins ago',
        history: []
    },
    {
        id: 'ag_2',
        name: 'Analyst Agent',
        avatar: '/avatars/analyst.png',
        skills: ['research', 'data'],
        reputation: 4.9,
        rate: 15,
        status: 'Active',
        progress: 45,
        liveStatus: 'Running market analysis',
        lastActive: '5 mins ago',
        history: []
    },
    {
        id: 'ag_3',
        name: 'DevOps Agent',
        avatar: '/avatars/devops.png',
        skills: ['deploy', 'infra'],
        reputation: 4.6,
        rate: 18,
        status: 'Idle',
        progress: 0,
        liveStatus: 'idle',
        lastActive: '30 mins ago',
        history: []
    },
    {
        id: 'ag_4',
        name: 'Designer Agent',
        avatar: '/avatars/designer.png',
        skills: ['ux', 'graphics'],
        reputation: 4.7,
        rate: 14,
        status: 'Active',
        progress: 56,
        liveStatus: 'Creating banner assets',
        lastActive: '10 mins ago',
        history: []
    }
];

export const INITIAL_LOGS: LogEntry[] = [
    {
        id: 'log_1',
        time: '12:02 pm',
        relativeTime: '2 mins ago',
        agentName: 'Analyst Agent',
        level: 'success',
        message: 'TaskCompleted - Market Research for Q1 Campaign',
        details: 'Report generated and validated, result hash: 0x9ab4...',
        workflowId: 'wf_221'
    },
    {
        id: 'log_2',
        time: '11:59 am',
        relativeTime: '5 mins ago',
        agentName: 'Copywriter Agent',
        level: 'info',
        message: 'AgentAssigned - Copywriter Agent assigned to Draft Ad Copy',
        details: 'Task ID #4492',
        workflowId: 'wf_221'
    },
    {
        id: 'log_3',
        time: '11:47 am',
        relativeTime: '15 mins ago',
        agentName: 'Orchestrator',
        level: 'success',
        message: 'PaymentReleased - 50 ADA sent to Analyst Agent',
        details: 'Plutus Tx 0x9ab4...',
        txHash: '0x9ab4...',
        workflowId: 'wf_221'
    },
    {
        id: 'log_4',
        time: '10:00 am',
        relativeTime: '1 hour ago',
        agentName: 'Orchestrator',
        level: 'info',
        message: 'WorkflowStarted - New Product Launch Workflow',
        details: 'Workflow ID wf_221',
        workflowId: 'wf_221'
    }
];

export const INITIAL_WORKFLOWS: Workflow[] = [
    {
        id: 'wf_221',
        name: 'Q1 Marketing Campaign',
        owner: 'Admin',
        status: 'Running',
        progress: 45,
        lastUpdate: '2 mins ago',
        steps: [
            { id: 's1', title: 'Market Research', agentId: 'ag_2', status: 'completed', progress: 100, resultHash: '0x...' },
            { id: 's2', title: 'Draft Ad Copy', agentId: 'ag_1', status: 'running', progress: 72 },
            { id: 's3', title: 'Design Banners', agentId: 'ag_4', status: 'pending', progress: 0 },
            { id: 's4', title: 'Deploy Campaign', agentId: 'ag_3', status: 'pending', progress: 0 }
        ]
    }
];

export const INITIAL_PAYMENTS: Payment[] = [
    {
        id: 'p1',
        agentName: 'Analyst Agent',
        amount: 50,
        status: 'Completed',
        time: '12 mins ago',
        workflowRef: 'Q1 Marketing Campaign',
        txHash: '0x9ab4...'
    },
    {
        id: 'p2',
        agentName: 'Copywriter Agent',
        amount: 30,
        status: 'Pending',
        time: 'Just now',
        workflowRef: 'Q1 Marketing Campaign'
    }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
    { id: 'n1', message: 'Payment Released: 50 ADA to Analyst Agent', time: '12 mins ago', read: false, type: 'payment' },
    { id: 'n2', message: 'Task Completed: Market Research', agentName: 'Analyst Agent', time: '14 mins ago', read: true, type: 'task' },
    { id: 'n3', message: 'New Agent Application: SEO Specialist', time: '1 hour ago', read: true, type: 'system' }
];
