import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface SurveySubmission {
  id: string;
  referenceNumber: string;
  fullName: string;
  phoneNumber: string;
  location: string;
  propertyType: "Home" | "Shop" | "Church" | "Office" | "Other";
  serviceNeeded: "CCTV installation" | "Phone monitoring" | "Gate automation" | "Other";
  additionalMessage?: string;
  status: "Pending Site Visit" | "Scheduled" | "Completed";
  createdAt: string;
}

// In-memory store for fast access and fallback across serverless requests
let memoryStore: SurveySubmission[] = [
  {
    id: "sample-1",
    referenceNumber: "SE-BENIN-101",
    fullName: "Sample Property Owner",
    phoneNumber: "08012345678",
    location: "Ikpoba Hill, Benin City",
    propertyType: "Home",
    serviceNeeded: "CCTV installation",
    additionalMessage: "Needs compound perimeter coverage with smartphone live access.",
    status: "Pending Site Visit",
    createdAt: new Date().toISOString(),
  },
];

const DATA_FILE = path.join(process.cwd(), "surveys.json");

function getSurveys(): SurveySubmission[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Could not read surveys file, using in-memory store:", error);
  }
  return memoryStore;
}

function saveSurveys(surveys: SurveySubmission[]) {
  memoryStore = surveys;
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(surveys, null, 2), "utf-8");
  } catch (error) {
    console.warn("Could not write surveys file (serverless environment):", error);
  }
}

export async function GET() {
  const surveys = getSurveys();
  return NextResponse.json({
    success: true,
    count: surveys.length,
    surveys,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      phoneNumber,
      location,
      propertyType,
      serviceNeeded,
      additionalMessage,
    } = body;

    // Field 1: Full name validation
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    // Field 2: Phone number / WhatsApp number validation
    if (!phoneNumber || typeof phoneNumber !== "string" || phoneNumber.trim().length < 8) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid phone or WhatsApp number for contact confirmation." },
        { status: 400 }
      );
    }

    // Field 3: Property location validation
    if (!location || typeof location !== "string" || location.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your property location in Benin City or Edo State." },
        { status: 400 }
      );
    }

    // Field 4: Property type normalization
    const validPropertyTypes = ["Home", "Shop", "Church", "Office", "Other"] as const;
    const normalizedPropertyType = validPropertyTypes.includes(propertyType) ? propertyType : "Home";

    // Field 5: Service needed normalization
    const validServices = [
      "CCTV installation",
      "Phone monitoring",
      "Gate automation",
      "Other",
    ] as const;
    const normalizedService = validServices.includes(serviceNeeded) ? serviceNeeded : "CCTV installation";

    // Generate unique Benin City survey reference ID
    const referenceNumber = `SE-BENIN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newSurvey: SurveySubmission = {
      id: "surv_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      referenceNumber,
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      location: location.trim(),
      propertyType: normalizedPropertyType,
      serviceNeeded: normalizedService,
      additionalMessage: additionalMessage ? String(additionalMessage).trim() : undefined,
      status: "Pending Site Visit",
      createdAt: new Date().toISOString(),
    };

    const currentSurveys = getSurveys();
    const updated = [newSurvey, ...currentSurveys];
    saveSurveys(updated);

    return NextResponse.json({
      success: true,
      message: "Site survey request received successfully. Our engineering team will contact you to schedule an in-person physical assessment.",
      referenceNumber,
      survey: newSurvey,
    });
  } catch (error) {
    console.error("Survey submission error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while processing your request. Please try again." },
      { status: 500 }
    );
  }
}
