export type VehicleStatus = "available" | "pending" | "sold";

export interface Vehicle {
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

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const vehicles: Vehicle[] = [
  {
    stock: "TC-1042",
    vin: "124379N612345",
    year: 1969,
    make: "Chevrolet",
    model: "Camaro",
    trim: "SS 396",
    mileage: 48210,
    price: 68900,
    exteriorColor: "Midnight Navy",
    interiorColor: "Black Houndstooth",
    transmission: "4-Speed Manual",
    engine: "396ci V8",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Coupe",
    condition: "Restored",
    status: "available",
    featured: true,
    newArrival: true,
    photos: [
      u("photo-1503376780353-7e6692767b70"),
      u("photo-1552519507-da3b142c6e3d"),
      u("photo-1494976388531-d1058494cdd8"),
    ],
    features: [
      "Numbers-matching 396 V8",
      "Cowl induction hood",
      "Rally wheels",
      "Power front disc brakes",
      "Restored interior",
      "New exhaust system",
    ],
    description:
      "A stunning rotisserie-restored 1969 Camaro SS 396 finished in deep Midnight Navy with a factory-correct black houndstooth interior. Runs and drives exceptional.",
  },
  {
    stock: "TC-1043",
    vin: "JS3TD62V0X4100001",
    year: 1967,
    make: "Ford",
    model: "Mustang",
    trim: "Fastback GT",
    mileage: 72540,
    price: 54500,
    exteriorColor: "Wimbledon White",
    interiorColor: "Red",
    transmission: "4-Speed Manual",
    engine: "289ci V8",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Fastback",
    condition: "Restored",
    status: "available",
    featured: true,
    photos: [
      u("photo-1494976388531-d1058494cdd8"),
      u("photo-1503376780353-7e6692767b70"),
    ],
    features: ["GT package", "Pony interior", "Dual exhaust", "Power steering"],
    description:
      "Iconic 1967 Mustang Fastback GT — the Bullitt look in classic white over red. Honest survivor with tasteful upgrades.",
  },
  {
    stock: "TC-1044",
    vin: "RM23H9G123456",
    year: 1970,
    make: "Plymouth",
    model: "Cuda",
    trim: "440 Six Pack",
    mileage: 39120,
    price: 124900,
    exteriorColor: "Plum Crazy Purple",
    interiorColor: "Black",
    transmission: "Automatic",
    engine: "440ci V8",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Coupe",
    condition: "Concours",
    status: "available",
    featured: true,
    photos: [
      u("photo-1542362567-b07e54358753"),
      u("photo-1552519507-da3b142c6e3d"),
    ],
    features: ["Shaker hood", "Pistol grip shifter", "Rally dash", "Concours restoration"],
    description:
      "Concours-restored 1970 Plymouth Cuda 440 Six Pack in factory Plum Crazy. A true investment-grade Mopar.",
  },
  {
    stock: "TC-1045",
    vin: "ZFFAA54A4M0089123",
    year: 1972,
    make: "Datsun",
    model: "240Z",
    mileage: 88450,
    price: 42500,
    exteriorColor: "Safari Gold",
    interiorColor: "Black",
    transmission: "4-Speed Manual",
    engine: "2.4L Inline-6",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Coupe",
    condition: "Restored",
    status: "available",
    photos: [
      u("photo-1583121274602-3e2820c69888"),
      u("photo-1492144534655-ae79c964c9d7"),
    ],
    features: ["Numbers-matching L24", "Restored interior", "New paint", "5-speed conversion available"],
    description:
      "Beautifully restored early 240Z in the iconic Safari Gold. Tight, rust-free body with a strong-running L24.",
  },
  {
    stock: "TC-1046",
    vin: "194375S110987",
    year: 1965,
    make: "Chevrolet",
    model: "Corvette",
    trim: "Sting Ray",
    mileage: 61200,
    price: 89500,
    exteriorColor: "Nassau Blue",
    interiorColor: "Saddle",
    transmission: "4-Speed Manual",
    engine: "327ci V8",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Coupe",
    condition: "Restored",
    status: "pending",
    photos: [
      u("photo-1492144534655-ae79c964c9d7"),
      u("photo-1583121274602-3e2820c69888"),
    ],
    features: ["Side-pipe exhaust", "Knock-off wheels", "Original 327", "Hardtop included"],
    description:
      "1965 Corvette Sting Ray in Nassau Blue with saddle interior — a midyear icon with the right options.",
  },
  {
    stock: "TC-1047",
    vin: "WP0AA2999LS012345",
    year: 1986,
    make: "Porsche",
    model: "911",
    trim: "Carrera Targa",
    mileage: 102300,
    price: 78900,
    exteriorColor: "Guards Red",
    interiorColor: "Black",
    transmission: "5-Speed Manual",
    engine: "3.2L Flat-6",
    fuelType: "Gasoline",
    driveType: "RWD",
    bodyStyle: "Targa",
    condition: "Driver",
    status: "sold",
    photos: [
      u("photo-1552519507-da3b142c6e3d"),
      u("photo-1542362567-b07e54358753"),
    ],
    features: ["G50 transmission", "Service records", "Fuchs wheels"],
    description:
      "Classic G-Body 911 Carrera Targa in iconic Guards Red. Well-sorted driver with extensive history.",
  },
];

export const featuredVehicles = vehicles.filter((v) => v.featured);

export const getVehicleByStock = (stock: string) =>
  vehicles.find((v) => v.stock.toLowerCase() === stock.toLowerCase());

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const formatMiles = (n: number) =>
  new Intl.NumberFormat("en-US").format(n) + " mi";
