import { NextRequest, NextResponse } from "next/server";
import { getContactMessages, saveContactMessage, markMessageRead } from "@/lib/storage";
import { getCurrentSession } from "@/lib/auth";
import {
  isDatabaseAvailable,
  getMessagesFromDb,
  saveMessageToDb,
  markMessageReadInDb,
} from "@/lib/db";

export async function GET() {
  const session = getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const dbAvailable = await isDatabaseAvailable();
    if (dbAvailable) {
      const dbMsgs = await getMessagesFromDb();
      if (dbMsgs && dbMsgs.length > 0) {
        return NextResponse.json(dbMsgs);
      }
    }
  } catch (err) {
    console.warn("MySQL GET messages failed, falling back to local JSON:", err);
  }

  const messages = getContactMessages();
  return NextResponse.json(messages);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Nama, email, dan pesan wajib diisi." },
        { status: 400 }
      );
    }

    const payload = {
      name,
      email,
      subject: subject || "Portfolio Inquiry",
      message,
    };

    // Save to MySQL
    let savedMsg = null;
    try {
      const dbAvailable = await isDatabaseAvailable();
      if (dbAvailable) {
        savedMsg = await saveMessageToDb(payload);
      }
    } catch (e) {
      console.warn("Failed to save message to MySQL:", e);
    }

    // Also backup to JSON file
    const fileSaved = saveContactMessage(payload);

    return NextResponse.json({
      success: true,
      message: "Pesan berhasil dikirim! Rifqi akan segera merespon.",
      data: savedMsg || fileSaved,
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Gagal mengirim pesan" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const session = getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

    try {
      const dbAvailable = await isDatabaseAvailable();
      if (dbAvailable) {
        await markMessageReadInDb(id);
      }
    } catch (e) {
      console.warn("Failed to mark read in MySQL:", e);
    }

    markMessageRead(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
