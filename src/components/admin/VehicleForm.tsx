import { useState, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createVehicle, updateVehicle, type VehicleInput } from "@/lib/vehicles-api";
import type { Vehicle } from "@/data/vehicles";

interface Props {
  initial?: Vehicle;
  mode: "create" | "edit";
}

const STATUSES = ["available", "pending", "sold"] as const;

export function VehicleForm({ initial, mode }: Props) {
  const navigate = useNavigate();
  const [decoding, setDecoding] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<VehicleInput>({
    stock: initial?.stock ?? "",
    vin: initial?.vin ?? "",
    year: initial?.year ?? new Date().getFullYear(),
    make: initial?.make ?? "",
    model: initial?.model ?? "",
    trim: initial?.trim ?? "",
    mileage: initial?.mileage ?? 0,
    price: initial?.price ?? 0,
    exterior_color: initial?.exteriorColor ?? "",
    interior_color: initial?.interiorColor ?? "",
    transmission: initial?.transmission ?? "",
    engine: initial?.engine ?? "",
    fuel_type: initial?.fuelType ?? "",
    drive_type: initial?.driveType ?? "",
    body_style: initial?.bodyStyle ?? "",
    condition: initial?.condition ?? "Restored",
    status: initial?.status ?? "available",
    featured: initial?.featured ?? false,
    new_arrival: initial?.newArrival ?? false,
    photos: initial?.photos ?? [],
    features: initial?.features ?? [],
    description: initial?.description ?? "",
  });

  // Local string buffers for array-y fields
  const [photosText, setPhotosText] = useState((initial?.photos ?? []).join("\n"));
  const [featuresText, setFeaturesText] = useState((initial?.features ?? []).join("\n"));

  useEffect(() => {
    setForm((f) => ({
      ...f,
      photos: photosText.split("\n").map((s) => s.trim()).filter(Boolean),
    }));
  }, [photosText]);

  useEffect(() => {
    setForm((f) => ({
      ...f,
      features: featuresText.split("\n").map((s) => s.trim()).filter(Boolean),
    }));
  }, [featuresText]);

  function set<K extends keyof VehicleInput>(key: K, value: VehicleInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function decodeVin() {
    const vin = form.vin?.trim();
    if (!vin || vin.length < 11) {
      toast.error("Enter a VIN (11+ characters)");
      return;
    }
    setDecoding(true);
    try {
      const res = await fetch(
        `https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues/${encodeURIComponent(vin)}?format=json`
      );
      const json = await res.json();
      const r = json?.Results?.[0] ?? {};
      const patch: Partial<VehicleInput> = {};
      if (r.ModelYear) patch.year = parseInt(r.ModelYear, 10) || form.year;
      if (r.Make) patch.make = titleCase(r.Make);
      if (r.Model) patch.model = titleCase(r.Model);
      if (r.Trim) patch.trim = r.Trim;
      if (r.BodyClass) patch.body_style = r.BodyClass;
      if (r.FuelTypePrimary) patch.fuel_type = r.FuelTypePrimary;
      if (r.DriveType) patch.drive_type = r.DriveType;
      if (r.TransmissionStyle) patch.transmission = r.TransmissionStyle;
      if (r.DisplacementL && r.EngineCylinders) {
        patch.engine = `${r.DisplacementL}L ${r.EngineCylinders}cyl`;
      } else if (r.EngineModel) {
        patch.engine = r.EngineModel;
      }
      const filled = Object.values(patch).filter(Boolean).length;
      if (filled === 0) {
        toast.warning("No data returned for that VIN");
      } else {
        setForm((f) => ({ ...f, ...patch }));
        toast.success(`Decoded ${filled} fields from VIN`);
      }
    } catch (e: any) {
      toast.error("VIN decode failed");
    } finally {
      setDecoding(false);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.stock.trim()) return toast.error("Stock # is required");
    if (!form.make.trim() || !form.model.trim()) return toast.error("Make and model are required");
    setSaving(true);
    try {
      if (mode === "create") {
        const created = await createVehicle(form);
        toast.success("Vehicle added");
        navigate({ to: "/admin/$id", params: { id: created.id } });
      } else if (initial?.id) {
        await updateVehicle(initial.id, form);
        toast.success("Vehicle updated");
        navigate({ to: "/admin" });
      }
    } catch (e: any) {
      toast.error(e.message ?? "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold">VIN & identification</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Paste a VIN to auto-fill year, make, model, body style, engine, and more.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto_220px]">
          <FormField label="VIN">
            <Input value={form.vin ?? ""} onChange={(e) => set("vin", e.target.value.toUpperCase())} placeholder="17-char VIN" />
          </FormField>
          <div className="flex items-end">
            <Button type="button" variant="secondary" onClick={decodeVin} disabled={decoding}>
              {decoding ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Auto-decode
            </Button>
          </div>
          <FormField label="Stock #">
            <Input value={form.stock} onChange={(e) => set("stock", e.target.value)} required />
          </FormField>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold">Vehicle</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FormField label="Year">
            <Input type="number" value={form.year} onChange={(e) => set("year", parseInt(e.target.value) || 0)} required />
          </FormField>
          <FormField label="Make">
            <Input value={form.make} onChange={(e) => set("make", e.target.value)} required />
          </FormField>
          <FormField label="Model">
            <Input value={form.model} onChange={(e) => set("model", e.target.value)} required />
          </FormField>
          <FormField label="Trim">
            <Input value={form.trim ?? ""} onChange={(e) => set("trim", e.target.value)} />
          </FormField>
          <FormField label="Body style">
            <Input value={form.body_style ?? ""} onChange={(e) => set("body_style", e.target.value)} />
          </FormField>
          <FormField label="Condition">
            <Input value={form.condition ?? ""} onChange={(e) => set("condition", e.target.value)} />
          </FormField>
          <FormField label="Mileage">
            <Input type="number" value={form.mileage} onChange={(e) => set("mileage", parseInt(e.target.value) || 0)} />
          </FormField>
          <FormField label="Price (USD)">
            <Input type="number" value={form.price} onChange={(e) => set("price", parseFloat(e.target.value) || 0)} />
          </FormField>
          <FormField label="Status">
            <Select value={form.status} onValueChange={(v) => set("status", v as VehicleInput["status"])}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold">Mechanical & colors</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FormField label="Exterior color">
            <Input value={form.exterior_color ?? ""} onChange={(e) => set("exterior_color", e.target.value)} />
          </FormField>
          <FormField label="Interior color">
            <Input value={form.interior_color ?? ""} onChange={(e) => set("interior_color", e.target.value)} />
          </FormField>
          <FormField label="Transmission">
            <Input value={form.transmission ?? ""} onChange={(e) => set("transmission", e.target.value)} />
          </FormField>
          <FormField label="Engine">
            <Input value={form.engine ?? ""} onChange={(e) => set("engine", e.target.value)} />
          </FormField>
          <FormField label="Fuel type">
            <Input value={form.fuel_type ?? ""} onChange={(e) => set("fuel_type", e.target.value)} />
          </FormField>
          <FormField label="Drive type">
            <Input value={form.drive_type ?? ""} onChange={(e) => set("drive_type", e.target.value)} />
          </FormField>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold">Photos & description</h2>
        <div className="mt-4 space-y-4">
          <FormField label="Photo URLs (one per line)">
            <Textarea rows={4} value={photosText} onChange={(e) => setPhotosText(e.target.value)} placeholder="https://…" />
          </FormField>
          {form.photos && form.photos.length > 0 && (
            <div className="flex gap-2 overflow-x-auto">
              {form.photos.map((p, i) => (
                <img key={i} src={p} alt="" className="h-20 w-28 rounded object-cover bg-muted" />
              ))}
            </div>
          )}
          <FormField label="Features (one per line)">
            <Textarea rows={4} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} />
          </FormField>
          <FormField label="Description">
            <Textarea rows={5} value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} />
          </FormField>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold">Visibility</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
            <div>
              <div className="font-medium text-sm">Featured</div>
              <div className="text-xs text-muted-foreground">Show on homepage headliners.</div>
            </div>
            <Switch checked={!!form.featured} onCheckedChange={(v) => set("featured", v)} />
          </label>
          <label className="flex items-center justify-between gap-4 rounded-lg border p-4">
            <div>
              <div className="font-medium text-sm">New arrival</div>
              <div className="text-xs text-muted-foreground">Adds a "New Arrival" badge.</div>
            </div>
            <Switch checked={!!form.new_arrival} onCheckedChange={(v) => set("new_arrival", v)} />
          </label>
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button asChild variant="outline"><Link to="/admin">Cancel</Link></Button>
        <Button type="submit" disabled={saving}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {mode === "create" ? "Add vehicle" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

function titleCase(s: string) {
  return s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}
