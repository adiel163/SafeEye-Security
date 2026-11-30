import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export interface SurveySubmission {
  id: string;
  referenceNumber: string;
  fullName: string;
  phoneNumber: string;
  propertyType: "Home" | "Shop" | "Church" | "Other";
  location: string;
  notes?: string;
  status: "Pending Site Visit" | "Scheduled" | "Completed";
  createdAt: string;
}

// In-memory fallback for serverless runtime environments
let memoryStore: SurveySubmission[] = [
  {
    id: "sample-1",
    referenceNumber: "SE-BENIN-101",
    fullName: "Sample Homeowner",
    phoneNumber: "08012345678",
    propertyType: "Home",
    location: "Ikpoba Hill, Benin City",
    notes: "Needs mobile viewing setup and night vision coverage.",
    status: "Pending Site Visit",
    createdAt: new Date().toISOString(),
  },
];

const DATA_FILE = path.join(process.cwd(), "surveys.json");

function getSurveys(): SurveySubmission[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.warn("Could not read surveys file, using memory store:", error);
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
    const { fullName, phoneNumber, propertyType, location, notes } = body;

    // Strict validation
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!phoneNumber || typeof phoneNumber !== "string" || phoneNumber.trim().length < 8) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid phone number so we can coordinate the visit." },
        { status: 400 }
      );
    }

    const validPropertyTypes = ["Home", "Shop", "Church", "Other"];
    const normalizedPropertyType = validPropertyTypes.includes(propertyType) ? propertyType : "Home";

    const referenceNumber = `SE-BENIN-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSurvey: SurveySubmission = {
      id: "surv_" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
      referenceNumber,
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      propertyType: normalizedPropertyType,
      location: (location || "Ikpoba Hill, Benin City").trim(),
      notes: notes ? String(notes).trim() : undefined,
      status: "Pending Site Visit",
      createdAt: new Date().toISOString(),
    };

    const currentSurveys = getSurveys();
    const updated = [newSurvey, ...currentSurveys];
    saveSurveys(updated);

    return NextResponse.json({
      success: true,
      message: "Survey request received successfully. Mr Ikponmwosa's team will contact you to schedule the site survey.",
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
