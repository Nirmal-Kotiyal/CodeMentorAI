// app/api/users/route.ts
import { connectToDatabase } from '@/db/db';
import User from '@/models/users';
import { NextResponse } from 'next/server';


export async function POST(req: Request) {
  await connectToDatabase();

  const { email, password } = await req.json();

  const user = await User.create({ email, password });

  return NextResponse.json({ user });
}
