import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { VehicleForm } from "@/components/admin/VehicleForm";

export const Route = createFileRoute("/_authenticated/admin/new")({
  head: () => ({ meta: [{ title: "Add vehicle — Admin" }] }),
  component: NewVehicle,
});

function NewVehicle() {
  return (
    <div className="bg-secondary/30 min-h-[80vh]">
      <div className="container-page py-8 max-w-5xl">
        <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>
        <h1 className="mt-3 font-display text-3xl font-semibold">Add vehicle</h1>
        <p className="text-sm text-muted-foreground mt-1 mb-8">
          Tip: paste a VIN and click Auto-decode to fill most fields instantly.
        </p>
        <VehicleForm mode="create" />
      </div>
    </div>
  );
}
