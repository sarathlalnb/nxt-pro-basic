import noteModel from "@/lib/models/notes";
import connectDb from "@/lib/mongoConfig";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectDb();

    //   extract reqbody data from the request
    const body = await req.json();

    //   create a new document in mongoDB
    let newNote = await noteModel.create(body);

    console.log(newNote);

    return NextResponse.json(newNote, { status: 201 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    connectDb();

    let allNotes = await noteModel.find();

    console.log(allNotes);
    return NextResponse.json(allNotes, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
