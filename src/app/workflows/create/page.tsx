"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Bot, Loader2, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Task {
    id: number
    title: string
    agent: string
    cost: string
}

interface Blueprint {
    tasks: Task[]
    totalCost: string
    estimatedTime: string
}

export default function CreateWorkflowPage() {
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [blueprint, setBlueprint] = useState<Blueprint | null>(null)

    const handleAnalyze = () => {
        setIsAnalyzing(true)
        // Mock API call
        setTimeout(() => {
            setIsAnalyzing(false)
            setBlueprint({
                tasks: [
                    { id: 1, title: "Market Research", agent: "Analyst Agent", cost: "5 ADA" },
                    { id: 2, title: "Draft Content Strategy", agent: "Strategist Agent", cost: "8 ADA" },
                    { id: 3, title: "Generate Ad Copy", agent: "Copywriter Agent", cost: "4 ADA" },
                    { id: 4, title: "Review & Optimize", agent: "Editor Agent", cost: "3 ADA" },
                ],
                totalCost: "20 ADA",
                estimatedTime: "2 hours"
            })
        }, 2000)
    }

    return (
        <div className="flex flex-col gap-6 p-6 max-w-4xl mx-auto w-full">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Create New Workflow</h1>
                <p className="text-muted-foreground">Describe your goal and let the AI orchestrate the rest.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="h-fit">
                    <CardHeader>
                        <CardTitle>Workflow Details</CardTitle>
                        <CardDescription>Define the parameters for your autonomous workflow.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="goal">Goal Description</Label>
                            <Textarea
                                id="goal"
                                placeholder="E.g., Launch a marketing campaign for a new DeFi protocol..."
                                className="min-h-[120px]"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="priority">Priority</Label>
                                <Select defaultValue="medium">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select priority" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="budget">Budget Limit (ADA)</Label>
                                <Input id="budget" type="number" placeholder="100" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" onClick={handleAnalyze} disabled={isAnalyzing || !!blueprint}>
                            {isAnalyzing ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Analyzing Goal...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Generate Blueprint
                                </>
                            )}
                        </Button>
                    </CardFooter>
                </Card>

                {blueprint && (
                    <Card className="border-primary/50 bg-primary/5 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bot className="h-5 w-5 text-primary" />
                                Workflow Blueprint
                            </CardTitle>
                            <CardDescription>
                                Proposed plan based on your goal.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="rounded-lg border bg-card p-4 space-y-3">
                                <div className="flex justify-between text-sm font-medium text-muted-foreground">
                                    <span>Estimated Cost: <span className="text-foreground">{blueprint.totalCost}</span></span>
                                    <span>Time: <span className="text-foreground">{blueprint.estimatedTime}</span></span>
                                </div>
                                <div className="space-y-2">
                                    {blueprint.tasks.map((task, index) => (
                                        <div key={task.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
                                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                                                {index + 1}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{task.title}</p>
                                                <p className="text-xs text-muted-foreground">{task.agent}</p>
                                            </div>
                                            <Badge variant="outline" className="text-xs">{task.cost}</Badge>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" size="lg">
                                Confirm & Start Workflow
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    )
}
