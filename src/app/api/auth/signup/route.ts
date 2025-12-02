import { NextResponse } from "next/server";
import db from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { gamertag, email, password } = body;

        // Validation
        if (!gamertag || !email || !password) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // Check if email already exists
        const existingUser = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (existingUser) {
            return NextResponse.json(
                { error: "Email already registered" },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Insert user
        const insert = db.prepare('INSERT INTO users (gamertag, email, password_hash) VALUES (?, ?, ?)');
        const info = insert.run(gamertag, email, hashedPassword);

        return NextResponse.json(
            {
                message: "Account created successfully",
                user: {
                    id: info.lastInsertRowid,
                    gamertag,
                    email,
                },
            },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Signup error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
