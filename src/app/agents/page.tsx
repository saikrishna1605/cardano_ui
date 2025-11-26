"use client";

import { useState } from "react";
import { useDemo } from "@/lib/demo-context";
import { Agent } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LayoutGrid, List as ListIcon, Search, Star, Clock, Zap, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function AgentsPage() {
    const { agents, hireAgent } = useDemo();
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
    const [hireDialogOpen, setHireDialogOpen] = useState(false);
    const [taskTitle, setTaskTitle] = useState("");
    const [budget, setBudget] = useState(0);

    const filteredAgents = agents.filter(agent =>
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleHireClick = (agent: Agent) => {
        setSelectedAgent(agent);
        setBudget(agent.rate);
        setHireDialogOpen(true);
    };

    const handleConfirmHire = () => {
        if (selectedAgent && taskTitle) {
            hireAgent(selectedAgent.id, taskTitle, budget);
            setHireDialogOpen(false);
            setTaskTitle("");
            toast.success(`Hired ${selectedAgent.name} for "${taskTitle}"`);
        }
    };

    return (
        <div className="flex flex-col gap-4 h-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search agents by name or skill..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "grid" | "list")}>
                        <TabsList>
                            <TabsTrigger value="grid"><LayoutGrid className="h-4 w-4" /></TabsTrigger>
                            <TabsTrigger value="list"><ListIcon className="h-4 w-4" /></TabsTrigger>
                        </TabsList>
                    </Tabs>
                </div>
            </div>

            <div className={viewMode === "grid" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "flex flex-col gap-4"}>
                {filteredAgents.map((agent) => (
                    <AgentCard
                        key={agent.id}
                        agent={agent}
                        viewMode={viewMode}
                        onView={() => setSelectedAgent(agent)}
                        onHire={() => handleHireClick(agent)}
                    />
                ))}
            </div>

            {/* Agent Details Sheet */}
            <Sheet open={!!selectedAgent && !hireDialogOpen} onOpenChange={(open) => !open && setSelectedAgent(null)}>
                <SheetContent className="w-[400px] sm:w-[540px] overflow-y-auto">
                    {selectedAgent && (
                        <>
                            <SheetHeader>
                                <div className="flex items-center gap-4 mb-4">
                                    <Avatar className="h-16 w-16">
                                        <AvatarImage src={selectedAgent.avatar} />
                                        <AvatarFallback>{selectedAgent.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <SheetTitle>{selectedAgent.name}</SheetTitle>
                                        <SheetDescription className="flex items-center gap-2">
                                            <Star className="h-4 w-4 fill-primary text-primary" />
                                            <span className="font-medium text-foreground">{selectedAgent.reputation}</span>
                                            <span>•</span>
                                            <span>{selectedAgent.rate} ADA/task</span>
                                        </SheetDescription>
                                    </div>
                                </div>
                            </SheetHeader>
                            <div className="space-y-6 py-4">
                                <div>
                                    <h4 className="text-sm font-medium mb-2">Status</h4>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={
                                            selectedAgent.status === 'Active' ? 'default' :
                                                selectedAgent.status === 'Busy' ? 'destructive' : 'secondary'
                                        }>
                                            {selectedAgent.status}
                                        </Badge>
                                        <span className="text-sm text-muted-foreground">{selectedAgent.liveStatus}</span>
                                    </div>
                                    {selectedAgent.status === 'Active' && (
                                        <div className="mt-2">
                                            <div className="flex justify-between text-xs mb-1">
                                                <span>Current Task Progress</span>
                                                <span>{selectedAgent.progress}%</span>
                                            </div>
                                            <Progress value={selectedAgent.progress} className="h-2" />
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <h4 className="text-sm font-medium mb-2">Skills</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedAgent.skills.map(skill => (
                                            <Badge key={skill} variant="outline">{skill}</Badge>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-medium mb-2">On-Chain Identity</h4>
                                    <div className="rounded-md border p-3 bg-muted/50">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-mono text-muted-foreground">addr1...{selectedAgent.id}</span>
                                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-2 mt-8">
                                    <Button className="flex-1" onClick={() => handleHireClick(selectedAgent)}>Hire Agent</Button>
                                    <Button variant="outline" className="flex-1">Message</Button>
                                </div>
                            </div>
                        </>
                    )}
                </SheetContent>
            </Sheet>

            {/* Hire Dialog */}
            <Dialog open={hireDialogOpen} onOpenChange={setHireDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hire {selectedAgent?.name}</DialogTitle>
                        <DialogDescription>
                            Create a new task and escrow funds.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="task">Task Title</Label>
                            <Input
                                id="task"
                                placeholder="e.g., Write blog post"
                                value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="budget">Budget (ADA)</Label>
                            <Input
                                id="budget"
                                type="number"
                                value={budget}
                                onChange={(e) => setBudget(Number(e.target.value))}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setHireDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleConfirmHire}>Confirm & Pay</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function AgentCard({ agent, viewMode, onView, onHire }: {
    agent: Agent;
    viewMode: "grid" | "list";
    onView: () => void;
    onHire: () => void;
}) {
    if (viewMode === "list") {
        return (
            <Card className="flex flex-col sm:flex-row items-center p-4 gap-4 hover:border-primary/50 transition-colors cursor-pointer group" onClick={onView}>
                <Avatar className="h-12 w-12">
                    <AvatarImage src={agent.avatar} />
                    <AvatarFallback>{agent.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-semibold">{agent.name}</h3>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-1">
                        {agent.skills.slice(0, 3).map(skill => (
                            <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-center sm:items-end gap-1 min-w-[120px]">
                    <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span className="font-medium">{agent.reputation}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{agent.rate} ADA/task</span>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <Button size="sm" variant="outline" className="flex-1 sm:flex-none" onClick={(e) => { e.stopPropagation(); onView(); }}>View</Button>
                    <Button size="sm" className="flex-1 sm:flex-none" onClick={(e) => { e.stopPropagation(); onHire(); }}>Hire</Button>
                </div>
            </Card>
        );
    }

    return (
        <Card className="flex flex-col hover:border-primary/50 transition-all hover:-translate-y-1 duration-200 cursor-pointer group" onClick={onView}>
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar className="h-12 w-12">
                    <AvatarImage src={agent.avatar} />
                    <AvatarFallback>{agent.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                    <h3 className="font-semibold truncate">{agent.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span>{agent.reputation}</span>
                        <span>•</span>
                        <span>{agent.rate} ADA</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-1 pb-2">
                <div className="flex flex-wrap gap-1 mb-4">
                    {agent.skills.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                    ))}
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3" />
                            {agent.status}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {agent.lastActive}
                        </span>
                    </div>
                    {agent.status === 'Active' && (
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                                <span className="truncate max-w-[150px]">{agent.liveStatus}</span>
                                <span>{agent.progress}%</span>
                            </div>
                            <Progress value={agent.progress} className="h-1.5" />
                        </div>
                    )}
                </div>
            </CardContent>
            <CardFooter className="pt-2 gap-2">
                <Button variant="outline" className="flex-1" onClick={(e) => { e.stopPropagation(); onView(); }}>View</Button>
                <Button className="flex-1" onClick={(e) => { e.stopPropagation(); onHire(); }}>Hire</Button>
            </CardFooter>
        </Card>
    );
}
