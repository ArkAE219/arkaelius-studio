import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth";
import { deleteEnquiry, updateEnquiry } from "@/lib/db";
import { enquiryUpdateSchema } from "@/lib/validation";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  const { id } = await context.params;

  try {
    const body = await req.json();
    const parsed = enquiryUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message ?? "Invalid update payload.",
        },
        { status: 400 }
      );
    }

    const updated = await updateEnquiry(id, parsed.data);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, enquiry: updated });
  } catch (error) {
    console.error("Admin enquiry PATCH error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to update enquiry.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.authorized) return auth.response;

  const { id } = await context.params;

  try {
    const deleted = await deleteEnquiry(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin enquiry DELETE error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to delete enquiry.",
      },
      { status: 500 }
    );
  }
}
