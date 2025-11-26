"use client";

import { useDemo } from "@/lib/demo-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { useRouter } from "next/navigation";

export default function WorkflowsPage() {
    const { workflows } = useDemo();
    const router = useRouter();

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold tracking-tight">Workflows</h2>
                <Button>Create Workflow</Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Workflows</CardTitle>
                    <CardDescription>Manage and monitor your AI agent workflows.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Owner</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Progress</TableHead>
                                <TableHead>Last Update</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {workflows.map((workflow) => (
                                <TableRow
                                    key={workflow.id}
                                    className="cursor-pointer hover:bg-muted/50"
                                    onClick={() => router.push(`/workflows/${workflow.id}`)}
                                >
                                    <TableCell className="font-mono">{workflow.id}</TableCell>
                                    <TableCell className="font-medium">{workflow.name}</TableCell>
                                    <TableCell>{workflow.owner}</TableCell>
                                    <TableCell>
                                        <Badge variant={workflow.status === 'Running' ? 'default' : 'secondary'}>
                                            {workflow.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Progress value={workflow.progress} className="w-[60px]" />
                                            <span className="text-xs text-muted-foreground">{workflow.progress}%</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{workflow.lastUpdate}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">View</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
