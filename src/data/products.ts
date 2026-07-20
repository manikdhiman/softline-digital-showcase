import cooler from "@/assets/product-cooler.jpg";
import tv from "@/assets/product-led-tv.jpg";
import grinder from "@/assets/product-grinder.jpg";
import washing from "@/assets/product-washing.jpg";
import geyser from "@/assets/product-geyser.jpg";
import fan from "@/assets/product-fan.jpg";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  variants: string[];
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
      "High Air Delivery",
      "Large Water Tank Capacity",
      "Multi-Speed Fan Control",
      "Corrosion-Resistant Build",
      "Low Power Consumption",
    ],
    variants: ["Desert Cooler 90L", "Desert Cooler 65L", "Personal Cooler 35L", "Tower Cooler"],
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
      "Wide Viewing Angle",
      "Multiple HDMI & USB Ports",
      "Built-in Speakers",
      "Slim & Modern Design",
    ],
    variants: ['24"', '32"', '43"', '50" Smart'],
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
      "Multiple Speed Settings",
      "Stainless Steel Blades",
      "Multiple Jar Attachments",
      "Overload Protection",
      "Easy to Clean",
    ],
    variants: ["3 Jar", "4 Jar", "Juicer + Mixer Combo"],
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
      "Rust-Proof Drum",
      "Long-Term Durability",
    ],
    variants: ["6.5 kg Semi", "7.2 kg Semi", "6 kg Fully Automatic", "7 kg Fully Automatic"],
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
      "Anti-Corrosion Tank",
      "Safe & Durable Build",
    ],
    variants: ["6L Instant", "10L Storage", "15L Storage", "25L Storage"],
  },
  {
    slug: "ceiling-fans",
    name: "Ceiling Fans",
    tagline: "Silent, powerful, year-round comfort",
    description:
      "Stylish and energy-efficient ceiling fans delivering strong air circulation with smooth, silent operation and premium finishes.",
    image: fan,
    features: [
      "High Air Delivery",
      "Energy-Efficient Motor",
      "Multiple Speed Settings",
      "Durable Blade Design",
      "Smooth & Silent Operation",
      "Multiple Colour Options",
    ],
    variants: ["1200mm Standard", "1200mm Decorative", "Premium Series"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
