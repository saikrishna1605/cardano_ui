"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Copy, ExternalLink, ShieldCheck } from "lucide-react"

const records = [
    { id: "tx1", workflow: "WF-1023", task: "Market Research", hash: "8f43...9a21", type: "Task Completion", agent: "did:masumi:analyst", fee: "0.15 ADA" },
    { id: "tx2", workflow: "WF-1023", task: "Payment", hash: "3c21...8b12", type: "Payment Release", agent: "did:masumi:analyst", fee: "0.17 ADA" },
    { id: "tx3", workflow: "WF-1024", task: "Code Gen", hash: "7d12...4c33", type: "Task Completion", agent: "did:masumi:coder", fee: "0.15 ADA" },
    { id: "tx4", workflow: "WF-1024", task: "Unit Tests", hash: "1a99...2b11", type: "Task Completion", agent: "did:masumi:tester", fee: "0.15 ADA" },
    { id: "tx5", workflow: "WF-1025", task: "Drafting", hash: "9e88...7f66", type: "Task Completion", agent: "did:masumi:writer", fee: "0.15 ADA" },
]

export default function BlockchainPage() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Blockchain Records</h1>
                <p className="text-muted-foreground">Immutable proof of work and payments on the Cardano blockchain.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>On-Chain Transactions</CardTitle>
                    <CardDescription>Verified via CIP-68 Metadata Standard</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Workflow ID</TableHead>
                                <TableHead>Task / Type</TableHead>
                                <TableHead>Agent Identity</TableHead>
                                <TableHead>Metadata Hash</TableHead>
                                <TableHead>Tx Fee</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {records.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell className="font-medium">{record.workflow}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span>{record.task}</span>
                                            <span className="text-xs text-muted-foreground">{record.type}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-mono text-xs text-muted-foreground">{record.agent}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="font-mono text-[10px]">{record.hash}</Badge>
                                            <ShieldCheck className="h-3 w-3 text-success" />
                                        </div>
                                    </TableCell>
                                    <TableCell>{record.fee}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <ExternalLink className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
