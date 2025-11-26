"use client";

import { useDemo } from "@/lib/demo-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function PaymentsPage() {
    const { payments, releasePayment, agents, hireAgent } = useDemo();

    const pendingPayments = payments.filter(p => p.status === 'Pending');
    const completedPayments = payments.filter(p => p.status === 'Completed');

    const handleRelease = (id: string) => {
        releasePayment(id);
        toast.success("Payment released successfully");
    };

    const recommendedAgents = agents.filter(a => a.status === 'Idle').slice(0, 3);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Payments & Escrow</h2>
                <Button>Add Funds</Button>
            </div>

            <Tabs defaultValue="pending" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="pending">Pending Payouts ({pendingPayments.length})</TabsTrigger>
                    <TabsTrigger value="completed">Completed History</TabsTrigger>
                </TabsList>

                <TabsContent value="pending" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Escrowed Funds</CardTitle>
                            <CardDescription>Funds held in smart contracts awaiting task completion.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {pendingPayments.length === 0 ? (
                                <div className="text-center py-10 text-muted-foreground">No pending payments.</div>
                            ) : (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Agent</TableHead>
                                            <TableHead>Workflow / Task</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Time</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {pendingPayments.map((payment) => (
                                            <TableRow key={payment.id}>
                                                <TableCell className="font-medium">{payment.agentName}</TableCell>
                                                <TableCell>{payment.workflowRef}</TableCell>
                                                <TableCell>₳ {payment.amount}</TableCell>
                                                <TableCell>{payment.time}</TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                                                        <Clock className="mr-1 h-3 w-3" /> Pending
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button size="sm" onClick={() => handleRelease(payment.id)}>Release Payment</Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="completed">
                    <Card>
                        <CardHeader>
                            <CardTitle>Transaction History</CardTitle>
                            <CardDescription>Record of all completed payments on the Cardano blockchain.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Agent</TableHead>
                                        <TableHead>Workflow / Task</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Time</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Transaction</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {completedPayments.map((payment) => (
                                        <TableRow key={payment.id}>
                                            <TableCell className="font-medium">{payment.agentName}</TableCell>
                                            <TableCell>{payment.workflowRef}</TableCell>
                                            <TableCell>₳ {payment.amount}</TableCell>
                                            <TableCell>{payment.time}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                                                    <CheckCircle className="mr-1 h-3 w-3" /> Completed
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {payment.txHash && (
                                                    <Button variant="ghost" size="sm" className="h-8 text-xs font-mono text-muted-foreground">
                                                        {payment.txHash.substring(0, 10)}... <ExternalLink className="ml-2 h-3 w-3" />
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Hire Agents for Project Manager</h3>
                <div className="grid gap-4 md:grid-cols-3">
                    {recommendedAgents.map((agent) => (
                        <Card key={agent.id}>
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={agent.avatar} />
                                    <AvatarFallback>{agent.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <CardTitle className="text-base truncate">{agent.name}</CardTitle>
                                    <CardDescription className="truncate">{agent.skills.join(', ')}</CardDescription>
                                </div>
                            </CardHeader>
                            <CardContent className="pb-2">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-muted-foreground">Rate</span>
                                    <span className="font-medium">{agent.rate} ADA/task</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Reputation</span>
                                    <span className="font-medium flex items-center gap-1">
                                        {agent.reputation} <span className="text-yellow-500">★</span>
                                    </span>
                                </div>
                            </CardContent>
                            <div className="p-4 pt-0">
                                <Button className="w-full" variant="secondary" onClick={() => {
                                    hireAgent(agent.id, "Quick Task", agent.rate);
                                    toast.success(`Hired ${agent.name}`);
                                }}>
                                    Quick Hire
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
