import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { usePostgres as isPostgresConfigured, getSQL, ensureTables } from "../../../../lib/db";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string }> }
) {
  const { key } = await context.params;

  if (isPostgresConfigured()) {
    try {
      await ensureTables();
      const sql = getSQL();
      const rows = await sql`
        SELECT mime_type, data
        FROM site_media
        WHERE key = ${key}
        LIMIT 1
      `;

      if (rows.length > 0 && rows[0].data) {
        const rawBase64 = String(rows[0].data).replace(/^data:[^;]+;base64,/, "");
        const buffer = Buffer.from(rawBase64, "base64");
        return new NextResponse(buffer, {
          status: 200,
          headers: {
            "Content-Type": String(rows[0].mime_type || "image/jpeg"),
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
          },
        });
      }
    } catch (error) {
      console.error(`Failed to read media '${key}' from Neon:`, error);
    }
  }

  // Graceful local fallback for profile-avatar if DB is unavailable
  if (key === "profile-avatar") {
    try {
      const localPath = path.join(process.cwd(), "public", "Jikesh.jpg");
      const fileBuffer = await fs.readFile(localPath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          "Content-Type": "image/jpeg",
          "Cache-Control": "public, max-age=3600",
        },
      });
    } catch {
      // fall through to 404
    }
  }

  return NextResponse.json({ error: "Media not found" }, { status: 404 });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ key: string }> }
) {
  const { key } = await context.params;

  if (!isPostgresConfigured()) {
    return NextResponse.json(
      { error: "Database not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const mimeType = typeof body.mimeType === "string" ? body.mimeType : "image/jpeg";
    const data = typeof body.data === "string" ? body.data : "";

    if (!data) {
      return NextResponse.json(
        { error: "Image data is required" },
        { status: 400 }
      );
    }

    await ensureTables();
    const sql = getSQL();
    await sql`
      INSERT INTO site_media (key, mime_type, data, updated_at)
      VALUES (${key}, ${mimeType}, ${data}, NOW())
      ON CONFLICT (key) DO UPDATE
      SET mime_type = EXCLUDED.mime_type,
          data = EXCLUDED.data,
          updated_at = NOW()
    `;

    return NextResponse.json({ success: true, key });
  } catch (error) {
    console.error(`Failed to save media '${key}' to Neon:`, error);
    return NextResponse.json(
      { error: "Failed to save media" },
      { status: 500 }
    );
  }
}
