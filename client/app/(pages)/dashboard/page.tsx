import { AppSidebar } from "@/app/components/sidebar/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DataTable, columns, payments as data} from "@/app/components/table/app-table";

export default function Home() {
    return (
        <section className="w-full h-auto centered">
            <SidebarProvider>
                <AppSidebar />
                <div className="container mx-auto py-10">
                    <DataTable columns={columns} data={data} />
                </div>
            </SidebarProvider>
        </section>
    );
}