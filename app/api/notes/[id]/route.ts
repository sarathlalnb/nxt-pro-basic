import connectDb from "@/lib/mongoConfig";
import noteModel from "@/lib/models/notes";
import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    let { id } = await params;

    connectDb();
    await noteModel.findByIdAndDelete(id);

    return NextResponse.json({ message: "Deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    let { id } = await params;
    let body = await req.json();
    connectDb();
    let updatedNote = await noteModel.findByIdAndUpdate(id, body, {
      new: true,
    });

    return NextResponse.json(updatedNote, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
