"use client";

import { useState, useEffect, useRef } from "react";
import { useDemo } from "@/lib/demo-context";
import { LogEntry } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, ChevronRight, Pause, Play, Search, Terminal, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LogsPage() {
    const { logs, agents } = useDemo();
    const [searchQuery, setSearchQuery] = useState("");
    const [levelFilter, setLevelFilter] = useState<string>("all");
    const [agentFilter, setAgentFilter] = useState<string>("all");
    const [autoScroll, setAutoScroll] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

    // Group logs by workflowId
    const groupedLogs = logs.reduce((acc, log) => {
        const key = log.workflowId || 'system';
        if (!acc[key]) acc[key] = [];
        acc[key].push(log);
        return acc;
    }, {} as Record<string, LogEntry[]>);

    // Filter groups
    const filteredGroups = Object.entries(groupedLogs).filter(([key, groupLogs]) => {
        // If any log in the group matches filters, keep the group
        return groupLogs.some(log => {
            const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                log.details?.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesLevel = levelFilter === "all" || log.level === levelFilter;
            const matchesAgent = agentFilter === "all" || log.agentName === agentFilter;
            return matchesSearch && matchesLevel && matchesAgent;
        });
    });

    // Auto-scroll effect
    useEffect(() => {
        if (autoScroll && scrollRef.current) {
            const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollContainer) {
                scrollContainer.scrollTop = scrollContainer.scrollHeight;
            }
        }
    }, [logs, autoScroll]);

    const toggleGroup = (key: string) => {
        setExpandedGroups(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search logs..."
                            className="pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Select value={levelFilter} onValueChange={setLevelFilter}>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Level" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Levels</SelectItem>
                            <SelectItem value="info">Info</SelectItem>
                            <SelectItem value="success">Success</SelectItem>
                            <SelectItem value="warning">Warning</SelectItem>
                            <SelectItem value="error">Error</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={agentFilter} onValueChange={setAgentFilter}>
                        <SelectTrigger className="w-[150px]">
                            <SelectValue placeholder="Agent" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Agents</SelectItem>
                            {agents.map(agent => (
                                <SelectItem key={agent.id} value={agent.name}>{agent.name}</SelectItem>
                            ))}
                            <SelectItem value="Orchestrator">Orchestrator</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAutoScroll(!autoScroll)}
                    className={cn(autoScroll && "bg-primary/10 text-primary border-primary/20")}
                >
                    {autoScroll ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                    {autoScroll ? "Pause Scrolling" : "Resume Scrolling"}
                </Button>
            </div>

            <div className="flex-1 rounded-md border bg-black/50 font-mono text-sm shadow-inner overflow-hidden">
                <ScrollArea className="h-full p-4" ref={scrollRef}>
                    <div className="space-y-6">
                        {filteredGroups.length === 0 && (
                            <div className="text-center text-muted-foreground py-10">No logs found matching filters.</div>
                        )}
                        {filteredGroups.map(([key, groupLogs]) => {
                            const isExpanded = expandedGroups[key] ?? true; // Default expanded
                            const workflowName = groupLogs[0]?.workflowId === 'wf_221' ? 'Q1 Marketing Campaign' : 'System Events';
                            const startTime = groupLogs[groupLogs.length - 1]?.time;

                            return (
                                <div key={key} className="border rounded-md bg-card/20 overflow-hidden">
                                    <div
                                        className="flex items-center gap-2 p-2 bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                                        onClick={() => toggleGroup(key)}
                                    >
                                        {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                        <span className="font-semibold">{workflowName}</span>
                                        <span className="text-xs text-muted-foreground ml-auto">Started {startTime}</span>
                                    </div>

                                    {isExpanded && (
                                        <div className="divide-y divide-border/50">
                                            {groupLogs.map((log) => (
                                                <LogLine key={log.id} log={log} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </ScrollArea>
            </div>
        </div>
    );
}

function LogLine({ log }: { log: LogEntry }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="group">
            <div
                className={cn(
                    "flex items-start gap-3 p-2 hover:bg-muted/30 transition-colors cursor-pointer",
                    expanded && "bg-muted/30"
                )}
                onClick={() => setExpanded(!expanded)}
            >
                <div className="w-20 text-xs text-muted-foreground shrink-0 pt-0.5">{log.time}</div>
                <div className="w-32 shrink-0 pt-0.5">
                    <span className={cn(
                        "text-xs px-1.5 py-0.5 rounded-sm font-medium",
                        log.level === 'info' && "text-blue-400 bg-blue-400/10",
                        log.level === 'success' && "text-green-400 bg-green-400/10",
                        log.level === 'warning' && "text-yellow-400 bg-yellow-400/10",
                        log.level === 'error' && "text-red-400 bg-red-400/10",
                    )}>
                        {log.level}
                    </span>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <span className="font-semibold text-primary/80">{log.agentName}</span>
                        <span className="text-muted-foreground truncate">{log.message}</span>
                    </div>
                </div>
            </div>
            {expanded && (
                <div className="pl-24 pr-4 pb-2 text-xs text-muted-foreground bg-muted/10">
                    <div className="p-2 rounded border border-border/50 bg-black/20 font-mono">
                        {log.details && <div className="mb-1">{log.details}</div>}
                        {log.txHash && (
                            <div className="flex items-center gap-1 text-blue-400 hover:underline cursor-pointer">
                                <span>View on Cardanoscan: {log.txHash}</span>
                                <ExternalLink className="h-3 w-3" />
                            </div>
                        )}
                        <div className="mt-2 text-xs opacity-50">Event ID: {log.id}</div>
                    </div>
                </div>
            )}
        </div>
    );
}
