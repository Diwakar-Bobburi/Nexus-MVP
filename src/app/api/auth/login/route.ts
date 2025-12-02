import { NextResponse } from "next/server";
import db from "@/lib/db";
import { verifyPassword, generateToken } from "@/lib/auth";
import { serialize } from "cookie";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Validation
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        // Find user
        const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

        if (!user) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Verify password
        const isValid = await verifyPassword(password, user.password_hash);

        if (!isValid) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Generate Token
        const token = generateToken({ userId: user.id, email: user.email, gamertag: user.gamertag });

        // Set Cookie
        const cookie = serialize('auth_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: '/',
            sameSite: 'strict',
        });

        const response = NextResponse.json(
            {
                message: "Login successful",
                user: {
                    id: user.id,
                    email: user.email,
                    gamertag: user.gamertag,
                },
            },
            { status: 200 }
        );

        response.headers.set('Set-Cookie', cookie);

        return response;

    } catch (error: any) {
        console.error("Login error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
