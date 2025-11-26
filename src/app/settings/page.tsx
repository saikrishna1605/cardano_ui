"use client";

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTheme } from "next-themes"
import { Copy, Moon, Sun, Wallet, User, Bell, Shield, Cpu } from "lucide-react"
import { useState, useEffect, useCallback } from "react"
import { toast } from "sonner"
import { useDemo } from "@/lib/demo-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function SettingsPage() {
    const { setTheme, theme } = useTheme()
    const { user, wallet } = useDemo()
    const [mounted, setMounted] = useState(false)

    // Necessary for preventing hydration mismatches with next-themes
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMounted(true)
    }, [])

    const copyToClipboard = useCallback((text: string) => {
        navigator.clipboard.writeText(text)
        toast.success("Copied to clipboard")
    }, [])

    if (!mounted) return null

    return (
        <div className="flex flex-col gap-6 p-4 md:p-6 max-w-5xl mx-auto w-full">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account, agents, and orchestrator preferences.</p>
            </div>

            <Tabs defaultValue="general" className="w-full">
                <TabsList className="grid w-full grid-cols-5 md:w-auto overflow-x-auto">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="agents">Agents</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="account">Account</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Appearance</CardTitle>
                            <CardDescription>Customize the UI theme.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Dark Mode</Label>
                                    <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Sun className="h-4 w-4 text-muted-foreground" />
                                    <Switch
                                        checked={theme === 'dark'}
                                        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                                    />
                                    <Moon className="h-4 w-4 text-muted-foreground" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Orchestrator Defaults</CardTitle>
                            <CardDescription>Global settings for workflow execution.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Default Currency</Label>
                                <Select defaultValue="ada">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select currency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ada">ADA (Cardano)</SelectItem>
                                        <SelectItem value="usd">USD (Stablecoin)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Default Task SLA (Hours)</Label>
                                <Input type="number" defaultValue={24} />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="agents" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Agent Execution</CardTitle>
                            <CardDescription>Configure how agents are managed and monitored.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Agent Timeout (Minutes)</Label>
                                <Input type="number" defaultValue={10} />
                                <p className="text-xs text-muted-foreground">Time allowed before orchestrator reassigns the task.</p>
                            </div>
                            <div className="grid gap-2">
                                <Label>Max Retries per Step</Label>
                                <Input type="number" defaultValue={2} />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Auto-Reassign on Failure</Label>
                                    <p className="text-sm text-muted-foreground">Automatically find a new agent if the current one fails.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Reputation System</CardTitle>
                            <CardDescription>Adjust how agent reputation influences selection.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Reputation Weight</Label>
                                <Select defaultValue="high">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select weight" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="low">Low (Prioritize Cost)</SelectItem>
                                        <SelectItem value="balanced">Balanced</SelectItem>
                                        <SelectItem value="high">High (Prioritize Quality)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Notification Preferences</CardTitle>
                            <CardDescription>Choose what you want to be notified about.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Task Completions</Label>
                                    <p className="text-sm text-muted-foreground">Notify when a task is finished.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Payment Releases</Label>
                                    <p className="text-sm text-muted-foreground">Notify when funds are released.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>System Errors</Label>
                                    <p className="text-sm text-muted-foreground">Notify on critical system failures.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>API Access</CardTitle>
                            <CardDescription>Manage your API keys for external integrations.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Masumi API Key</Label>
                                <div className="flex gap-2">
                                    <Input value="sk_live_51M...demo" readOnly className="font-mono" />
                                    <Button variant="outline" size="icon" onClick={() => copyToClipboard("sk_live_51M...demo")}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                </div>
                                <p className="text-xs text-muted-foreground">This is a demo placeholder key.</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Connected Wallet</CardTitle>
                            <CardDescription>Manage your connected Cardano wallet.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 border rounded-lg bg-card/50">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <Wallet className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Demo Wallet</p>
                                        <p className="text-sm text-muted-foreground font-mono">{wallet.address}</p>
                                    </div>
                                </div>
                                <Button variant="outline" className="text-destructive hover:text-destructive">Disconnect</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="account" className="space-y-4 mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Profile</CardTitle>
                            <CardDescription>Manage your public profile information.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-6">
                                <Avatar className="h-20 w-20">
                                    <AvatarImage src={user?.avatar} />
                                    <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
                                </Avatar>
                                <Button variant="outline">Change Avatar</Button>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label>Display Name</Label>
                                    <Input defaultValue={user?.name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Email</Label>
                                    <Input defaultValue={user?.email} readOnly />
                                </div>
                                <div className="grid gap-2 md:col-span-2">
                                    <Label>Role</Label>
                                    <Input defaultValue={user?.role} readOnly />
                                </div>
                                <div className="grid gap-2 md:col-span-2">
                                    <Label>Bio</Label>
                                    <Input defaultValue={user?.bio} />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Button onClick={() => toast.success("Profile updated")}>Save Changes</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
