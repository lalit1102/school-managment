import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDB from "@/lib/mongodb";
import User from "@/models/User";
import { registerRequestSchema } from "@/lib/schema/registerSchema";
import { ZodError } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerRequestSchema.parse(body);

    await connectToDB();

    const existing = await User.findOne({ email: parsed.email });
    if (existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Email already exists",
          errors: [],
        },
        { status: 409 }
      );
    }

    const hashed = await bcrypt.hash(parsed.password, 10);

    const user = await User.create({
      name: parsed.name,
      email: parsed.email,
      password: hashed,
      role: parsed.role || "student",
    });

    const safeUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    };

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        data: { user: safeUser },
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      console.log("Register validation failed", err.issues);
      return NextResponse.json(
        {
          success: false,
          message: "Validation error",
          errors: err.issues,
        },
        { status: 422 }
      );
    }

    if (err instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          message: err.message,
          errors: [],
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
        errors: [],
      },
      { status: 500 }
    );
  }
}