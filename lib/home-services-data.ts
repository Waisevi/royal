/**
 * Home services slugs and content. URLs are at root: /roof-power-washing etc (no /home-services/).
 */

export const validHomeServices = [
  "window-washing",
  "roof-power-washing",
  "building-power-washing",
  "power-washing-backyard",
  "solar-panel-cleaning",
  "christmas-lights-installation",
  "permanent-lights-installation",
  "landscape-lights-installation",
] as const;

export type HomeServiceSlug = (typeof validHomeServices)[number];

export const homeServicesData: Record<string, {
  title: string;
  description: string;
  subDescription: string;
  duration: string;
  pricing: { label: string; value: string; note?: string }[];
  process: { title: string; icon: string; text: string }[];
  highlights: string[];
}> = {
  "window-washing": {
    title: "Professional Window Cleaning",
    description: "Clear, Honest & Efficient Results for Your Home.",
    subDescription: "At Royal Appliance Services, we go beyond appliance repair to offer top-quality window cleaning designed to leave your home looking spotless and refreshed.",
    duration: "1–2 Hours",
    pricing: [
      { label: "Exterior & Interior", value: "$7 per window side", note: "Includes sliding glass and floor-to-ceiling doors" },
      { label: "Screen Cleaning", value: "$5 per screen", note: "Professional screen cleaning add-on (optional)" }
    ],
    process: [
      { title: "Estimate", icon: "solar:clipboard-list-bold", text: "Upon arrival, our team will perform a full count of all windows to give you an accurate, upfront estimate — no hidden fees." },
      { title: "Preparation", icon: "mdi:shield-check", text: "Before cleaning begins, we remove all window screens and clear the surrounding areas to protect your home and landscape." },
      { title: "Exterior", icon: "solar:water-bold", text: "Using a professional-grade water-fed pole system, we wash the exterior glass to a streak-free, crystal-clear finish." },
      { title: "Interior", icon: "solar:home-bold", text: "We hand-wash every interior window using all-natural, non-toxic products, making it safe for kids and pets." }
    ],
    highlights: ["Streak-Free Finish", "Eco-Friendly Products", "Licensed & Insured", "Screen Cleaning Included"]
  },
  "roof-power-washing": {
    title: "Expert Roof Pressure Washing",
    description: "Restoring Your Roof's Appearance & Extending Its Life.",
    subDescription: "Our trained technicians safely and effectively remove dirt, moss, algae, and buildup—restoring your roof's structure and appearance.",
    duration: "2–4 Hours",
    pricing: [
      { label: "Starting Price", value: "$250" },
      { label: "Per Square Foot", value: "$0.35 – $0.55", note: "Based on complexity and roof material" }
    ],
    process: [
      { title: "Assessment", icon: "mdi:clipboard-check", text: "We evaluate the condition and material of your roof to determine the safest pressure levels." },
      { title: "Treatment", icon: "solar:leaf-bold", text: "Biodegradable, environmentally safe solutions are applied to break down moss and algae." },
      { title: "Precision Wash", icon: "solar:washing-machine-bold", text: "High-efficiency equipment is used to deliver a deep clean without damaging shingles." }
    ],
    highlights: ["Damage-Free Cleaning", "Moss & Algae Removal", "Structural Preservation", "Biodegradable Solutions"]
  },
  "building-power-washing": {
    title: "House & Building Power Washing",
    description: "Revive Your Home's Exterior with Professional Precision.",
    subDescription: "We specialize in removing dirt, grime, mold, and mildew from siding, brick, stucco, and more—enhancing your property's appearance and longevity.",
    duration: "3–6 Hours",
    pricing: [
      { label: "Starting Price", value: "$200" },
      { label: "Per Square Foot", value: "$0.30", note: "Custom quotes tailored to property size" }
    ],
    process: [
      { title: "Surface Review", icon: "mdi:home-check", text: "We identify all surface types (brick, stucco, wood) to choose the right cleaning agent." },
      { title: "Soft Wash", icon: "solar:waterdrops-bold", text: "A specialized soft-wash technique is used for delicate sidings like vinyl or old wood." },
      { title: "Detail Rinse", icon: "mdi:water", text: "Final rinse ensures no residue is left on windows or doors." }
    ],
    highlights: ["Stucco & Brick Specialists", "Mildew Removal", "Enhanced Curb Appeal", "Property-Specific Tools"]
  },
  "power-washing-backyard": {
    title: "Patio, Driveway & Backyard Washing",
    description: "Refresh and Restore Your Outdoor Living Spaces.",
    subDescription: "Whether it's your patio, driveway, backyard, or walkways, our team delivers deep, consistent cleaning that boosts curb appeal.",
    duration: "1–2 Hours",
    pricing: [
      { label: "Per Square Foot", value: "$0.20", note: "High-quality service with no hidden fees" }
    ],
    process: [
      { title: "Estimate", icon: "solar:checklist-minimalistic-bold", text: "We measure the surface area and evaluate condition for a clear, customized quote." },
      { title: "Preparation", icon: "solar:tuning-square-bold", text: "We remove obstacles and assess materials to determine the safest method." },
      { title: "Deep Clean", icon: "solar:wind-bold", text: "Precise removal of dirt, mold, and grime, leaving surfaces spotless and uniform." }
    ],
    highlights: ["Driveway Restoration", "Uniform Clean Finish", "Obstacle Management", "Tough Stain Removal"]
  },
  "solar-panel-cleaning": {
    title: "Solar Panel Cleaning Services",
    description: "Maximize Energy, Maximize Your Savings.",
    subDescription: "Keep your solar energy system running at peak performance. Clean panels can generate up to 12–14% more energy.",
    duration: "5 Mins Per Panel",
    pricing: [
      { label: "Standard Cleaning", value: "$10 – $12 per panel", note: "Based on access and quantity" },
      { label: "Protective Coating", value: "$20 add-on", note: "Helps repel dust and keeps panels cleaner longer" }
    ],
    process: [
      { title: "Assessment", icon: "mdi:clipboard-check", text: "Evaluation of the solar panel layout to provide a precise estimate." },
      { title: "Filtration", icon: "solar:water-bold", text: "We use deionized, filtered water systems to eliminate mineral buildup." },
      { title: "Gentle Scrub", icon: "mdi:brush", text: "Soft-bristle brushes remove dust and pollen without damage." }
    ],
    highlights: ["Up to 14% Energy Gain", "Deionized Water System", "Zero Mineral Buildup", "Damage-Free Guarantee"]
  },
  "christmas-lights-installation": {
    title: "Premium Christmas Light Installation",
    description: "Make This Holiday Season Shine Without the Stress.",
    subDescription: "From design to cleanup, we handle every detail so you can enjoy a festive display beautiful enough for any neighborhood.",
    duration: "Project Based",
    pricing: [
      { label: "Installation", value: "$4 per linear foot", note: "Materials not included" },
      { label: "Tailored Designs", value: "Custom Quote", note: "For large or complex properties" }
    ],
    process: [
      { title: "Consultation", icon: "solar:chat-round-dots-bold", text: "We understand your vision and the features that make your property unique." },
      { title: "Design", icon: "solar:pen-bold", text: "Custom lighting layout that beautifully highlights architectural elements." },
      { title: "Expert Install", icon: "solar:star-bold", text: "Secure placement and brilliant effects that turn heads." }
    ],
    highlights: ["Custom Holiday Design", "Secure Installation", "Commercial & Residential", "Stunning Spacing"]
  },
  "permanent-lights-installation": {
    title: "Permanent Lighting Installation",
    description: "Year-Round Elegance & Lasting Value for Your Home.",
    subDescription: "Whether it's for special occasions or a polished look year-round, our permanent solutions offer durability and efficiency.",
    duration: "2 Hours per 100ft",
    pricing: [
      { label: "Base Installation", value: "$5.50 per linear foot", note: "A fraction of competitor costs" },
      { label: "Lighting Supply", value: "Available Add-on", note: "Premium-grade, weather-resistant systems" }
    ],
    process: [
      { title: "Architecture Sync", icon: "solar:ruler-pen-bold", text: "Careful installation to match your architecture for a clean finish." },
      { title: "Durability Test", icon: "solar:shield-check-bold", text: "Engineering for weather resistance and year-round brilliance." },
      { title: "System Setup", icon: "solar:lightbulb-bold", text: "Connection to your home automation or standard controls." }
    ],
    highlights: ["Aesthetic Integration", "Smart Home Compatible", "Energy Efficient", "Fraction of Competitor Costs"]
  },
  "landscape-lights-installation": {
    title: "Landscape & Outdoor Lighting",
    description: "Illuminate Your Home with Style & Security.",
    subDescription: "Transform your yard, patio, or garden. We highlight your space's natural beauty while improving visibility and safety.",
    duration: "2–4 Hours",
    pricing: [
      { label: "Starting Price", value: "$60", note: "For simple landscape lighting setups" },
      { label: "Consultation", value: "Free", note: "Available with any installation" }
    ],
    process: [
      { title: "Design Planning", icon: "mdi:drawing", text: "We craft a layout that highlights safety and architectural features." },
      { title: "Fixture Install", icon: "solar:settings-minimalistic-bold", text: "Secure, weather-resistant mounting for long-term reliability." },
      { title: "Final Test", icon: "solar:check-circle-bold", text: "Comprehensive testing to ensure flawless operation at night." }
    ],
    highlights: ["Security Enhancement", "Weather-Proof Fixtures", "Pathway Visibility", "Professional Layout"]
  },
};
