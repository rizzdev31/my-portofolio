import { NextRequest, NextResponse } from "next/server";
import { getPortfolioData, savePortfolioData } from "@/lib/storage";
import { getCurrentSession } from "@/lib/auth";
import {
  getPortfolioDataFromDb,
  savePortfolioDataToDb,
  isDatabaseAvailable,
} from "@/lib/db";

export async function GET() {
  try {
    const dbAvailable = await isDatabaseAvailable();
    if (dbAvailable) {
      const dbData = await getPortfolioDataFromDb();
      if (dbData) {
        return NextResponse.json({
          ...dbData,
          _dbConnected: true,
          _dbType: "MySQL (XAMPP)",
        });
      }
    }
  } catch (err) {
    console.warn("MySQL GET failed, falling back to local JSON:", err);
  }

  // Fallback to JSON file storage
  const fileData = getPortfolioData();
  return NextResponse.json({
    ...fileData,
    _dbConnected: false,
    _dbType: "Local JSON Fallback",
  });
}

export async function PUT(request: NextRequest) {
  const session = getCurrentSession();
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Please login to CMS." },
      { status: 401 }
    );
  }

  try {
    const updatedData = await request.json();

    // 1. Dual-write to MySQL (Primary)
    let mysqlSaved = false;
    try {
      const dbAvailable = await isDatabaseAvailable();
      if (dbAvailable) {
        mysqlSaved = await savePortfolioDataToDb(updatedData);
      }
    } catch (err) {
      console.error("Failed to write to MySQL:", err);
    }

    // 2. Dual-write to JSON file (Backup / offline fallback)
    const fileSaved = savePortfolioData(updatedData);

    if (!mysqlSaved && !fileSaved) {
      return NextResponse.json(
        { error: "Gagal menyimpan perubahan ke database maupun file lokal." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: mysqlSaved
        ? "Perubahan berhasil disimpan ke database MySQL (XAMPP) & disinkronkan!"
        : "Perubahan disimpan ke file lokal (Koneksi MySQL terputus).",
      mysqlSaved,
      fileSaved,
      data: updatedData,
    });
  } catch (error) {
    console.error("PUT portfolio error:", error);
    return NextResponse.json(
      { error: "Format data tidak valid" },
      { status: 400 }
    );
  }
}
