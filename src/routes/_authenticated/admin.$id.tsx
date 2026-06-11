import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { VehicleForm } from "@/components/admin/VehicleForm";
import { fetchVehicleById } from "@/lib/vehicles-api";

export const Route = createFileRoute("/_authenticated/admin/$id")({
  head: () => ({ meta: [{ title: "Edit vehicle — Admin" }] }),
  component: EditVehicle,
});

function EditVehicle() {
  const { id } = Route.useParams();
  const { data: vehicle, isLoading, error } = useQuery({
    queryKey: ["vehicle", id],
    queryFn: async () => {
      const v = await fetchVehicleById(id);
      if (!v) throw notFound();
      return v;
    },
  });

  return (
    <div className="bg-secondary/30 min-h-[80vh]">
      <div className="container-page py-8 max-w-5xl">
        <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>

        {isLoading ? (
          <div className="py-12 text-muted-foreground">Loading…</div>
        ) : error || !vehicle ? (
          <div className="py-12 text-muted-foreground">Vehicle not found.</div>
        ) : (
          <>
            <h1 className="mt-3 font-display text-3xl font-semibold">
              Edit · {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <p className="text-sm text-muted-foreground mt-1 mb-8">Stock #{vehicle.stock}</p>
            <VehicleForm mode="edit" initial={vehicle} />
          </>
        )}
      </div>
    </div>
  );
}
