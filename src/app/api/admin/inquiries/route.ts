import { getFirestore } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { adminApp } from "@/lib/firebaseAdmin";

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  status: "new" | "in_progress" | "replied";
  createdAt: string;
}

const VALID_STATUSES = new Set<InquiryRecord["status"]>([
  "new",
  "in_progress",
  "replied",
]);

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const db = getFirestore(adminApp);
    const snap = await db
      .collection("inquiries")
      .orderBy("createdAt", "desc")
      .limit(100)
      .get();

    const inquiries: InquiryRecord[] = snap.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: String(data.name ?? ""),
        email: String(data.email ?? ""),
        service: String(data.service ?? "General Inquiry"),
        message: String(data.message ?? ""),
        status:
          data.status === "in_progress" || data.status === "replied"
            ? data.status
            : "new",
        createdAt: String(data.createdAt ?? ""),
      };
    });

    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Failed to load inquiries:", error);
    return NextResponse.json(
      { error: "Failed to load inquiries from Firestore." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id, status } = (await request.json()) as {
      id?: string;
      status?: InquiryRecord["status"];
    };
    if (!id || !status || !VALID_STATUSES.has(status)) {
      return NextResponse.json(
        { error: "Invalid inquiry id or status." },
        { status: 400 }
      );
    }

    const db = getFirestore(adminApp);
    await db.collection("inquiries").doc(id).update({ status });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to update inquiry:", error);
    return NextResponse.json(
      { error: "Failed to update inquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const { id } = (await request.json()) as { id?: string };
    if (!id) {
      return NextResponse.json(
        { error: "Missing inquiry id." },
        { status: 400 }
      );
    }

    const db = getFirestore(adminApp);
    await db.collection("inquiries").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete inquiry:", error);
    return NextResponse.json(
      { error: "Failed to delete inquiry." },
      { status: 500 }
    );
  }
}
