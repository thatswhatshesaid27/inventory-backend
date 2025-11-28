// app/api/users/route.js
import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { getUsersController, createUserController } from "@/controllers/userController";
import { success, error } from "@/utils/responseHandler";

export async function GET() {
  try {
    await connectDB();
    const users = await getUsersController();
    return NextResponse.json(success(users, "Users fetched"));
  } catch (err) {
    return NextResponse.json(error("Failed to fetch users"), { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const user = await createUserController(body);
    return NextResponse.json(success(user, "User created"), { status: 201 });
  } catch (err) {
    console.error("❌ POST Error Message:", err.message);
  
    return NextResponse.json(
      error("Failed to create user: " + err.message),
      { status: 500 }
    );
  }
}

