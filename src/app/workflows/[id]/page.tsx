"use client";

import { useState, use } from "react";
import { useDemo } from "@/lib/demo-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Pause, RotateCcw, CheckCircle, ExternalLink, User } from "lucide-react";
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useRouter } from "next/navigation";

// Custom Node Component
const CustomNode = ({ data }: { data: { label: string, status: string, agent: string } }) => (
    <div className={`px-4 py-2 shadow-md rounded-md border-2 bg-card min-w-[150px] ${data.status === 'completed' ? 'border-green-500' :
        data.status === 'running' ? 'border-blue-500' :
            data.status === 'failed' ? 'border-red-500' :
                'border-muted'
        }`}>
        <div className="font-bold text-sm">{data.label}</div>
        <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <User className="h-3 w-3" /> {data.agent}
        </div>
    </div>
);

const nodeTypes = { custom: CustomNode };

export default function WorkflowExecutionPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { workflows, agents } = useDemo();
    const router = useRouter();

    const workflow = workflows.find(w => w.id === id);

    // Generate ReactFlow nodes and edges from workflow steps
    const initialNodes = workflow?.steps.map((step, index) => ({
        id: step.id,
        type: 'custom',
        position: { x: 100 + (index * 250), y: 100 },
        data: {
            label: step.title,
            status: step.status,
            agent: agents.find(a => a.id === step.agentId)?.name || 'Unknown Agent'
        },
    })) || [];

    const initialEdges = workflow?.steps.slice(0, -1).map((step, index) => ({
        id: `e${step.id}-${workflow.steps[index + 1].id}`,
        source: step.id,
        target: workflow.steps[index + 1].id,
        animated: step.status === 'completed' || step.status === 'running',
        style: { stroke: step.status === 'completed' ? '#22c55e' : '#64748b' },
        markerEnd: { type: MarkerType.ArrowClosed },
    })) || [];

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [selectedStepId, setSelectedStepId] = useState<string | null>(null);

    if (!workflow) {
        return <div className="p-8 text-center">Workflow not found</div>;
    }

    const selectedStep = workflow.steps.find(s => s.id === selectedStepId) || workflow.steps.find(s => s.status === 'running') || workflow.steps[0];
    const assignedAgent = agents.find(a => a.id === selectedStep?.agentId);

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.push('/workflows')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            {workflow.name}
                            <Badge variant="outline" className="font-mono text-xs">{workflow.id}</Badge>
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Status: {workflow.status}</span>
                            <span>•</span>
                            <span>Overall Progress: {workflow.progress}%</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm"><Pause className="mr-2 h-4 w-4" /> Pause</Button>
                    <Button variant="destructive" size="sm">Cancel</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 min-h-0">
                <Card className="lg:col-span-2 flex flex-col">
                    <CardHeader className="py-3 px-4 border-b">
                        <CardTitle className="text-sm">Task Graph</CardTitle>
                    </CardHeader>
                    <div className="flex-1 bg-muted/10 relative">
                        <ReactFlow
                            nodes={nodes}
                            edges={edges}
                            onNodesChange={onNodesChange}
                            onEdgesChange={onEdgesChange}
                            nodeTypes={nodeTypes}
                            fitView
                            attributionPosition="bottom-right"
                        >
                            <Background color="#333" gap={16} />
                            <Controls />
                            <MiniMap style={{ background: '#1a1d22' }} nodeColor="#3E7EFF" />
                        </ReactFlow>
                    </div>
                </Card>

                <div className="flex flex-col gap-4 overflow-hidden">
                    <Card className="flex-1 flex flex-col">
                        <CardHeader className="py-3 px-4 border-b">
                            <CardTitle className="text-sm">Step Details</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 overflow-y-auto p-4 space-y-6">
                            {selectedStep ? (
                                <>
                                    <div>
                                        <h3 className="text-lg font-semibold mb-1">{selectedStep.title}</h3>
                                        <div className="flex items-center gap-2 mb-4">
                                            <Badge variant={
                                                selectedStep.status === 'completed' ? 'default' :
                                                    selectedStep.status === 'running' ? 'secondary' : 'outline'
                                            }>
                                                {selectedStep.status.toUpperCase()}
                                            </Badge>
                                            <span className="text-sm text-muted-foreground">ID: {selectedStep.id}</span>
                                        </div>

                                        <div className="space-y-4">
                                            <div className="p-3 rounded-md bg-muted/50 border">
                                                <div className="text-xs font-medium text-muted-foreground mb-2">ASSIGNED AGENT</div>
                                                <div className="flex items-center gap-3">
                                                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                                                        {assignedAgent?.name[0]}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium">{assignedAgent?.name}</div>
                                                        <div className="text-xs text-muted-foreground">{assignedAgent?.skills.join(', ')}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {selectedStep.status === 'running' && (
                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-sm">
                                                        <span>Progress</span>
                                                        <span>{selectedStep.progress}%</span>
                                                    </div>
                                                    <Progress value={selectedStep.progress} />
                                                    <div className="text-xs text-muted-foreground animate-pulse">
                                                        {assignedAgent?.liveStatus}...
                                                    </div>
                                                </div>
                                            )}

                                            {selectedStep.status === 'completed' && (
                                                <div className="p-3 rounded-md bg-green-500/10 border border-green-500/20">
                                                    <div className="flex items-center gap-2 text-green-500 font-medium mb-1">
                                                        <CheckCircle className="h-4 w-4" />
                                                        Validation Successful
                                                    </div>
                                                    <div className="text-xs text-muted-foreground mb-2">
                                                        Output verified by Orchestrator
                                                    </div>
                                                    {selectedStep.resultHash && (
                                                        <div className="flex items-center gap-1 text-xs text-blue-400 cursor-pointer hover:underline">
                                                            <ExternalLink className="h-3 w-3" />
                                                            Proof: {selectedStep.resultHash}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t space-y-2">
                                        <Button className="w-full" variant="outline" disabled={selectedStep.status === 'completed'}>
                                            <RotateCcw className="mr-2 h-4 w-4" />
                                            Retry Step
                                        </Button>
                                        <Button className="w-full" variant="outline" disabled={selectedStep.status === 'completed'}>
                                            <User className="mr-2 h-4 w-4" />
                                            Reassign Agent
                                        </Button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center text-muted-foreground py-10">
                                    Select a step to view details
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="py-3 px-4 border-b">
                            <CardTitle className="text-sm">Timeline</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y">
                                {workflow.steps.map((step, i) => (
                                    <div
                                        key={step.id}
                                        className={`p-3 flex items-center gap-3 cursor-pointer hover:bg-muted/50 transition-colors ${selectedStepId === step.id ? 'bg-muted/50' : ''}`}
                                        onClick={() => setSelectedStepId(step.id)}
                                    >
                                        <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs border ${step.status === 'completed' ? 'bg-green-500/20 border-green-500 text-green-500' :
                                            step.status === 'running' ? 'bg-blue-500/20 border-blue-500 text-blue-500' :
                                                'bg-muted border-muted-foreground text-muted-foreground'
                                            }`}>
                                            {step.status === 'completed' ? <CheckCircle className="h-3 w-3" /> : i + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-sm font-medium truncate">{step.title}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
