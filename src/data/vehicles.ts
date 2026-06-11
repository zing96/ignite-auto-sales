export type VehicleStatus = "available" | "pending" | "sold";

export interface Vehicle {
  id?: string;
  stock: string;
  vin: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  mileage: number;
  price: number;
  exteriorColor: string;
  interiorColor: string;
  transmission: string;
  engine: string;
  fuelType: string;
  driveType: string;
  bodyStyle: string;
  condition: string;
  status: VehicleStatus;
  featured?: boolean;
  newArrival?: boolean;
  photos: string[];
  features: string[];
  description: string;
}

export interface VehicleRow {
  id: string;
  stock: string;
  vin: string | null;
  year: number;
  make: string;
  model: string;
  trim: string | null;
  mileage: number;
  price: number | string;
  exterior_color: string | null;
  interior_color: string | null;
  transmission: string | null;
  engine: string | null;
  fuel_type: string | null;
  drive_type: string | null;
  body_style: string | null;
  condition: string | null;
  status: VehicleStatus;
  featured: boolean;
  new_arrival: boolean;
  photos: string[] | null;
  features: string[] | null;
  description: string | null;
}

export function rowToVehicle(r: VehicleRow): Vehicle {
  return {
    id: r.id,
    stock: r.stock,
    vin: r.vin ?? "",
    year: r.year,
    make: r.make,
    model: r.model,
    trim: r.trim ?? undefined,
    mileage: r.mileage,
    price: typeof r.price === "string" ? parseFloat(r.price) : r.price,
    exteriorColor: r.exterior_color ?? "",
    interiorColor: r.interior_color ?? "",
    transmission: r.transmission ?? "",
    engine: r.engine ?? "",
    fuelType: r.fuel_type ?? "",
    driveType: r.drive_type ?? "",
    bodyStyle: r.body_style ?? "",
    condition: r.condition ?? "",
    status: r.status,
    featured: r.featured,
    newArrival: r.new_arrival,
    photos: r.photos ?? [],
    features: r.features ?? [],
    description: r.description ?? "",
  };
}

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const formatMiles = (n: number) =>
  new Intl.NumberFormat("en-US").format(n) + " mi";
