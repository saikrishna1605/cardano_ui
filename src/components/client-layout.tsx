"use client";

import { usePathname, useRouter } from "next/navigation";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useDemo } from "@/lib/demo-context";
import { useEffect } from "react";

export function ClientLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user } = useDemo();
    const router = useRouter();
    const isLoginPage = pathname === "/login";

    useEffect(() => {
        if (!user && !isLoginPage) {
            router.push("/login");
        }
    }, [user, isLoginPage, router]);

    if (isLoginPage) {
        return <main className="h-screen w-full bg-background">{children}</main>;
    }

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <Header />
                <main className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
