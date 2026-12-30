export const industries = ["Retail & Wholesale", "Food & Pharmaceuticals", "Transport & Logistics", "Manufacturing", "Automotive", "Ports & Terminals", "Chemical & Energy", "Forestry & Wood", "Construction & Stone Yards", "Other"];
export const capacities = [...["3", "4", "4.5", "5", "5.5", "6", "7", "8.5", "10", "12", "14", "16"].map((n) => `${n} Tonnes`), "Not Sure"];
export const environments = ["Warehouse", "Factory", "Construction Site", "Port & Terminal", "Outdoor / Rough Terrain", "Other"];

/** form field name -> label used in the WhatsApp enquiry template */
export const fields = {
  name: "Full Name", company: "Company Name", phone: "Contact Number", email: "Email Address",
  industry: "Industry", capacity: "Required Load Capacity", height: "Required Lift Height",
  environment: "Working Environment", message: "Message / Additional Requirements",
} as const;
