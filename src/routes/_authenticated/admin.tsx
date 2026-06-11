import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Plus,
  Pencil,
  Trash2,
  Copy,
  LogOut,
  ExternalLink,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { formatMiles, formatPrice, type VehicleStatus } from "@/data/vehicles";
import {
  fetchVehicles,
  deleteVehicle,
  duplicateVehicle,
  setVehicleStatus,
} from "@/lib/vehicles-api";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Inventory" }] }),
  component: AdminInventory,
});

function AdminInventory() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAdmin, loading: authLoading, user } = useAuth();
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | VehicleStatus>("all");
  const [deleting, setDeleting] = useState<{ id: string; label: string } | null>(null);

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["admin-vehicles"],
    queryFn: fetchVehicles,
    enabled: isAdmin,
  });

  if (!authLoading && !isAdmin) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-2xl font-semibold">Admin access required</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your account ({user?.email}) is signed in but not an administrator.
        </p>
        <Button asChild className="mt-6"><Link to="/">Back to site</Link></Button>
      </div>
    );
  }

  const filtered = vehicles.filter((v) => {
    if (statusFilter !== "all" && v.status !== statusFilter) return false;
    if (q.trim()) {
      const hay = `${v.year} ${v.make} ${v.model} ${v.trim ?? ""} ${v.stock} ${v.vin}`.toLowerCase();
      if (!hay.includes(q.trim().toLowerCase())) return false;
    }
    return true;
  });

  const counts = {
    all: vehicles.length,
    available: vehicles.filter((v) => v.status === "available").length,
    pending: vehicles.filter((v) => v.status === "pending").length,
    sold: vehicles.filter((v) => v.status === "sold").length,
  };

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  async function handleStatus(id: string, status: VehicleStatus) {
    try {
      await setVehicleStatus(id, status);
      await queryClient.invalidateQueries({ queryKey: ["admin-vehicles"] });
      toast.success("Status updated");
    } catch (e: any) {
      toast.error(e.message ?? "Failed to update");
    }
  }

  async function handleDuplicate(id: string) {
    try {
      const v = await duplicateVehicle(id);
      await queryClient.invalidateQueries({ queryKey: ["admin-vehicles"] });
      toast.success(`Duplicated as ${v.stock}`);
    } catch (e: any) {
      toast.error(e.message ?? "Failed to duplicate");
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    try {
      await deleteVehicle(deleting.id);
      await queryClient.invalidateQueries({ queryKey: ["admin-vehicles"] });
      toast.success("Vehicle deleted");
      setDeleting(null);
    } catch (e: any) {
      toast.error(e.message ?? "Failed to delete");
    }
  }

  return (
    <div className="bg-secondary/30 min-h-[80vh]">
      <div className="container-page py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">Admin</div>
            <h1 className="mt-1 font-display text-3xl font-semibold">Inventory</h1>
            <p className="text-sm text-muted-foreground mt-1">{user?.email}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/admin/new"><Plus className="h-4 w-4" /> Add vehicle</Link>
            </Button>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { k: "all" as const, l: "Total", n: counts.all },
            { k: "available" as const, l: "Available", n: counts.available },
            { k: "pending" as const, l: "Pending", n: counts.pending },
            { k: "sold" as const, l: "Sold", n: counts.sold },
          ].map((s) => (
            <button
              key={s.k}
              onClick={() => setStatusFilter(s.k)}
              className={`text-left rounded-lg border bg-background p-4 transition-colors ${statusFilter === s.k ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/40"}`}
            >
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
              <div className="mt-1 font-display text-2xl font-semibold">{s.n}</div>
            </button>
          ))}
        </div>

        <Card className="p-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search stock #, VIN, year, make, model…"
              className="pl-9"
            />
          </div>
        </Card>

        <Card className="overflow-hidden p-0">
          {isLoading ? (
            <div className="p-12 text-center text-muted-foreground">Loading inventory…</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">
              No vehicles match. <Link to="/admin/new" className="text-primary hover:underline">Add one</Link>.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Photo</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead className="hidden md:table-cell">Stock</TableHead>
                  <TableHead className="hidden lg:table-cell">Mileage</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="w-[150px]">Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell>
                      <div className="h-12 w-16 overflow-hidden rounded bg-muted">
                        {v.photos[0] && (
                          <img src={v.photos[0]} alt="" className="h-full w-full object-cover" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">
                        {v.year} {v.make} {v.model}
                      </div>
                      {v.trim && <div className="text-xs text-muted-foreground">{v.trim}</div>}
                      <div className="md:hidden text-xs text-muted-foreground mt-0.5">#{v.stock}</div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{v.stock}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm">{formatMiles(v.mileage)}</TableCell>
                    <TableCell className="font-semibold text-primary">{formatPrice(v.price)}</TableCell>
                    <TableCell>
                      <Select value={v.status} onValueChange={(val) => handleStatus(v.id!, val as VehicleStatus)}>
                        <SelectTrigger className="h-8 w-[130px]">
                          <SelectValue>
                            <StatusBadge status={v.status} />
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="available">Available</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="sold">Sold</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button asChild variant="ghost" size="icon" title="View public page">
                          <Link to="/vehicles/$stock" params={{ stock: v.stock }} target="_blank">
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button asChild variant="ghost" size="icon" title="Edit">
                          <Link to="/admin/$id" params={{ id: v.id! }}>
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" title="Duplicate" onClick={() => handleDuplicate(v.id!)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Delete"
                          onClick={() => setDeleting({ id: v.id!, label: `${v.year} ${v.make} ${v.model}` })}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this vehicle?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleting?.label} will be permanently removed from inventory. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function StatusBadge({ status }: { status: VehicleStatus }) {
  if (status === "available") return <Badge className="bg-success text-success-foreground">Available</Badge>;
  if (status === "pending") return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
  return <Badge className="bg-foreground text-background">Sold</Badge>;
}
