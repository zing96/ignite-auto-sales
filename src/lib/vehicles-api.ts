import { supabase } from "@/integrations/supabase/client";
import { rowToVehicle, type Vehicle, type VehicleRow } from "@/data/vehicles";

// Untyped table accessor — generated types don't yet include `vehicles`.
const table = () => (supabase as unknown as { from: (t: string) => any }).from("vehicles");

export async function fetchVehicles(): Promise<Vehicle[]> {
  const { data, error } = await table()
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as VehicleRow[]).map(rowToVehicle);
}

export async function fetchFeaturedVehicles(): Promise<Vehicle[]> {
  const { data, error } = await table()
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as VehicleRow[]).map(rowToVehicle);
}

export async function fetchVehicleByStock(stock: string): Promise<Vehicle | null> {
  const { data, error } = await table().select("*").eq("stock", stock).maybeSingle();
  if (error) throw error;
  return data ? rowToVehicle(data as VehicleRow) : null;
}

export async function fetchVehicleById(id: string): Promise<Vehicle | null> {
  const { data, error } = await table().select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? rowToVehicle(data as VehicleRow) : null;
}

export type VehicleInput = {
  stock: string;
  vin?: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  mileage: number;
  price: number;
  exterior_color?: string;
  interior_color?: string;
  transmission?: string;
  engine?: string;
  fuel_type?: string;
  drive_type?: string;
  body_style?: string;
  condition?: string;
  status: "available" | "pending" | "sold";
  featured?: boolean;
  new_arrival?: boolean;
  photos?: string[];
  features?: string[];
  description?: string;
};

export async function createVehicle(input: VehicleInput) {
  const { data, error } = await table().insert(input).select().single();
  if (error) throw error;
  return data;
}

export async function updateVehicle(id: string, input: Partial<VehicleInput>) {
  const { data, error } = await table().update(input).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteVehicle(id: string) {
  const { error } = await table().delete().eq("id", id);
  if (error) throw error;
}

export async function setVehicleStatus(id: string, status: "available" | "pending" | "sold") {
  return updateVehicle(id, { status });
}

export async function duplicateVehicle(id: string): Promise<Vehicle> {
  const original = await fetchVehicleById(id);
  if (!original) throw new Error("Vehicle not found");
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  const copy: VehicleInput = {
    stock: `${original.stock}-${suffix}`,
    vin: original.vin || undefined,
    year: original.year,
    make: original.make,
    model: original.model,
    trim: original.trim,
    mileage: original.mileage,
    price: original.price,
    exterior_color: original.exteriorColor,
    interior_color: original.interiorColor,
    transmission: original.transmission,
    engine: original.engine,
    fuel_type: original.fuelType,
    drive_type: original.driveType,
    body_style: original.bodyStyle,
    condition: original.condition,
    status: "available",
    featured: false,
    new_arrival: true,
    photos: original.photos,
    features: original.features,
    description: original.description,
  };
  const row = await createVehicle(copy);
  return rowToVehicle(row as VehicleRow);
}
