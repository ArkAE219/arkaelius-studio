import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { createProject, getDatabaseStatus, getProjects } from "@/lib/db";
import { projectSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const projects = await getProjects();
    return NextResponse.json({
      success: true,
      dbStatus: getDatabaseStatus(),
      projects,
    });
  } catch (error) {
    console.error("Admin projects GET error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load projects." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  try {
    const body = await req.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid project data.",
        },
        { status: 400 }
      );
    }

    const created = await createProject(parsed.data);
    return NextResponse.json(
      { success: true, project: created },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin projects POST error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to create project.",
      },
      { status: 400 }
    );
  }
}
