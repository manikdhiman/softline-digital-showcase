import cooler from "@/assets/product-cooler.jpg";
import tv from "@/assets/product-led-tv.jpg";
import grinder from "@/assets/product-grinder.jpg";
import washing from "@/assets/product-washing.jpg";
import geyser from "@/assets/product-geyser.jpg";
import fan from "@/assets/product-fan.jpg";

export type Variant = {
  name: string;
  capacity?: string;
  power?: string;
  highlight: string;
  specs: string[];
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  variants: Variant[];
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "air-coolers",
    name: "Air Coolers",
    tagline: "Powerful cooling built for Indian summers",
    description:
      "Energy-efficient desert and personal air coolers with iron body and plastic body variants. High air delivery, large water tanks, and corrosion-resistant build engineered for long summers.",
    image: cooler,
    features: [
      "Iron Body & Plastic Body Options",
      "High Air Delivery up to 4500 m³/hr",
      "Large Water Tank Capacity",
      "Multi-Speed Fan Control",
      "Corrosion-Resistant Build",
      "Low Power Consumption",
      "Honeycomb Cooling Pads",
      "Castor Wheels for Mobility",
    ],
    specs: [
      { label: "Body Type", value: "Iron / Plastic" },
      { label: "Warranty", value: "1 Year Comprehensive" },
      { label: "Power", value: "180–220 W" },
      { label: "Ideal Room Size", value: "Up to 600 sq ft" },
    ],
    variants: [
      { name: "Desert Cooler 90L", capacity: "90 Litres", power: "220 W", highlight: "Flagship desert cooler for large rooms", specs: ["Iron body", "Honeycomb pads", "4500 m³/hr air delivery", "Castor wheels"] },
      { name: "Desert Cooler 65L", capacity: "65 Litres", power: "200 W", highlight: "Balanced cooling for medium halls", specs: ["Iron body", "Honeycomb pads", "3500 m³/hr air delivery", "Auto swing"] },
      { name: "Personal Cooler 35L", capacity: "35 Litres", power: "170 W", highlight: "Compact cooler for bedrooms", specs: ["Plastic body", "Wood-wool pads", "2200 m³/hr air delivery", "Silent operation"] },
      { name: "Tower Cooler", capacity: "45 Litres", power: "180 W", highlight: "Slim vertical design for tight spaces", specs: ["Plastic body", "Honeycomb pads", "Remote control", "Ice chamber"] },
    ],
  },
  {
    slug: "led-television",
    name: "LED Televisions",
    tagline: "Crystal-clear visuals, everyday entertainment",
    description:
      "Vibrant colors and energy-efficient LED panels. Slim, modern designs with rich connectivity for a premium home entertainment experience.",
    image: tv,
    features: [
      "Full HD & HD Ready Options",
      "Energy-Efficient LED Panel",
      "Wide 178° Viewing Angle",
      "Multiple HDMI & USB Ports",
      "Built-in 20W Speakers",
      "Slim & Modern Design",
      "Smart Android Options",
      "Screen Mirroring Support",
    ],
    specs: [
      { label: "Panel", value: "IPS LED" },
      { label: "Warranty", value: "2 Years" },
      { label: "Refresh Rate", value: "60 Hz" },
      { label: "Connectivity", value: "HDMI, USB, AV, Wi-Fi (Smart)" },
    ],
    variants: [
      { name: 'HD Ready 24"', capacity: "24 inch", power: "35 W", highlight: "Perfect for kitchens & bedrooms", specs: ["1366×768 HD", "2 HDMI · 2 USB", "20W speakers", "Wall-mount ready"] },
      { name: 'HD Ready 32"', capacity: "32 inch", power: "55 W", highlight: "Best-seller for Indian living rooms", specs: ["1366×768 HD", "2 HDMI · 2 USB", "Cinema mode", "A+ grade panel"] },
      { name: 'Full HD 43"', capacity: "43 inch", power: "85 W", highlight: "Full HD cinema at home", specs: ["1920×1080 FHD", "3 HDMI · 2 USB", "24W box speakers", "Slim bezel"] },
      { name: 'Smart Android 50"', capacity: "50 inch", power: "110 W", highlight: "4K Smart TV with Android", specs: ["3840×2160 4K", "Android 11", "Netflix · YouTube · Prime", "Voice remote"] },
    ],
  },
  {
    slug: "juicer-mixer-grinder",
    name: "Juicer Mixer Grinder",
    tagline: "The kitchen workhorse",
    description:
      "Versatile appliance for daily Indian kitchens — juice, mix, and grind with powerful motors, stainless steel blades, and multiple jars.",
    image: grinder,
    features: [
      "Powerful 750W Motor",
      "3 Speed Settings + Pulse",
      "Stainless Steel Blades",
      "Unbreakable Poly-Carbonate Jars",
      "Overload Protection",
      "Easy to Clean",
      "2-Year Motor Warranty",
      "ABS Body with Anti-skid Feet",
    ],
    specs: [
      { label: "Motor", value: "550 – 900 W Copper" },
      { label: "Warranty", value: "2 Years Motor / 1 Year Product" },
      { label: "Speeds", value: "3 + Pulse" },
      { label: "Body", value: "ABS with Steel Trim" },
    ],
    variants: [
      { name: "3 Jar Classic", power: "550 W", highlight: "Everyday grinding essentials", specs: ["Wet · Dry · Chutney jars", "3 speeds + pulse", "Copper motor", "Overload protection"] },
      { name: "4 Jar Pro", power: "750 W", highlight: "Complete kitchen kit", specs: ["Wet · Dry · Chutney · Juicer jars", "3 speeds + pulse", "Heavy-duty motor", "SS blades"] },
      { name: "Juicer + Mixer Combo", power: "900 W", highlight: "Centrifugal juicer + full mixer", specs: ["Large juicer jar", "Anti-drip spout", "Stainless mesh", "Wet & dry jars included"] },
      { name: "Compact Mixer 500W", power: "500 W", highlight: "Entry-level for small families", specs: ["2 jars", "2 speeds + pulse", "Compact footprint", "Poly-carbonate jars"] },
    ],
  },
  {
    slug: "washing-machine",
    name: "Washing Machines",
    tagline: "Reliable fabric care, day after day",
    description:
      "Semi-automatic and fully automatic washing machines with multiple wash programs, rust-proof drums, and energy-efficient performance.",
    image: washing,
    features: [
      "Semi-Automatic & Fully Automatic",
      "Multiple Wash Programs",
      "Energy-Efficient Operation",
      "Fabric Care Technology",
      "Rust-Proof Polypropylene Drum",
      "Long-Term Durability",
      "Powerful Wash Motor",
      "Air Dry Function",
    ],
    specs: [
      { label: "Type", value: "Semi Auto / Top Load" },
      { label: "Warranty", value: "2 Years Product / 5 Years Motor" },
      { label: "Wash Programs", value: "Up to 8" },
      { label: "Body", value: "Rust-proof PP" },
    ],
    variants: [
      { name: "6.5 kg Semi-Automatic", capacity: "6.5 kg", power: "340 W", highlight: "Twin-tub for small families", specs: ["Wash + Spin tub", "Air dry", "Rust-proof body", "Lint filter"] },
      { name: "7.2 kg Semi-Automatic", capacity: "7.2 kg", power: "360 W", highlight: "Best-selling twin-tub", specs: ["Powerful wash motor", "3 wash programs", "Buzzer indicator", "Casters"] },
      { name: "6 kg Fully Automatic", capacity: "6 kg", power: "380 W", highlight: "One-touch fully auto top load", specs: ["8 wash programs", "Fuzzy logic", "Digital display", "Child lock"] },
      { name: "7 kg Fully Automatic", capacity: "7 kg", power: "400 W", highlight: "Bigger loads, smart wash", specs: ["8 wash programs", "Auto-restart", "Delay start", "Stainless drum"] },
    ],
  },
  {
    slug: "water-geysers",
    name: "Water Geysers",
    tagline: "Fast, safe, reliable hot water",
    description:
      "Fast-heating and energy-efficient water geysers with anti-corrosion tanks and pressure relief valves for safe operation.",
    image: geyser,
    features: [
      "Quick Heating Technology",
      "Energy-Efficient Design",
      "Multiple Capacity Options",
      "Pressure Relief Valve",
      "Glass-lined Anti-Corrosion Tank",
      "Safe & Durable Build",
      "Adjustable Thermostat",
      "5-Star Energy Rating on Storage",
    ],
    specs: [
      { label: "Type", value: "Instant / Storage" },
      { label: "Warranty", value: "5 Years Tank / 2 Years Element" },
      { label: "Pressure", value: "Up to 8 bar" },
      { label: "Rating", value: "IP-X4 Splash-proof" },
    ],
    variants: [
      { name: "3L Instant", capacity: "3 Litres", power: "3000 W", highlight: "On-demand hot water for kitchens", specs: ["Instant heating", "Copper element", "Auto cut-off", "Wall-mount"] },
      { name: "6L Instant", capacity: "6 Litres", power: "3000 W", highlight: "Quick showers, compact size", specs: ["Rapid heat", "Neon indicator", "PUF insulation", "Pressure valve"] },
      { name: "10L Storage", capacity: "10 Litres", power: "2000 W", highlight: "Ideal for bathrooms", specs: ["Glass-lined tank", "Thermostat control", "PUF insulated", "5-star rated"] },
      { name: "15L Storage", capacity: "15 Litres", power: "2000 W", highlight: "Family-size hot water storage", specs: ["Anti-corrosion tank", "Magnesium anode", "Multi-function safety valve", "High-pressure ready"] },
      { name: "25L Storage", capacity: "25 Litres", power: "2000 W", highlight: "Large households & bathtubs", specs: ["Vertical mount", "PUF insulated", "8 bar pressure", "5-year tank warranty"] },
    ],
  },
  {
    slug: "ceiling-fans",
    name: "Ceiling Fans",
    tagline: "Silent, powerful, year-round comfort",
    description:
      "Stylish and energy-efficient ceiling fans delivering strong air circulation with smooth, silent operation and premium finishes.",
    image: fan,
    features: [
      "High Air Delivery up to 230 CMM",
      "Energy-Efficient Copper Motor",
      "Multiple Speed Settings",
      "Aerodynamic Blade Design",
      "Smooth & Silent Operation",
      "Multiple Colour Options",
      "Anti-Dust Coating",
      "Wide Voltage Operation",
    ],
    specs: [
      { label: "Sweep", value: "1200 mm" },
      { label: "Warranty", value: "2 Years" },
      { label: "Speed", value: "380 RPM" },
      { label: "Motor", value: "100% Copper" },
    ],
    variants: [
      { name: "1200mm Standard", capacity: "1200 mm", power: "75 W", highlight: "Everyday reliable ceiling fan", specs: ["100% copper motor", "380 RPM", "3 aluminium blades", "Anti-dust coating"] },
      { name: "1200mm Decorative", capacity: "1200 mm", power: "72 W", highlight: "Premium finish for living rooms", specs: ["Decorative trims", "High-gloss paint", "Silent operation", "Wide voltage"] },
      { name: "Premium Deco Series", capacity: "1200 mm", power: "70 W", highlight: "Designer fan with underlight", specs: ["LED underlight", "Remote control", "5-star rated", "Reversible option"] },
      { name: "BLDC Energy Saver", capacity: "1200 mm", power: "28 W", highlight: "Super energy-efficient BLDC", specs: ["Remote control", "6 speeds", "65% power saving", "Silent BLDC motor"] },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
