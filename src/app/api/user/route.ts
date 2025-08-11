// app/api/users/route.ts
import { connectToDatabase } from '@/db/db';
import User from '@/models/users';
import { NextResponse } from 'next/server';

export async function GET() {
  await connectToDatabase();

  const users = await User.find();
  console.log(users)
  return NextResponse.json({ users:["asdfasdfasdf"] });
}

export async function POST(req: Request) {
  await connectToDatabase();

  const { name, email } = await req.json();

  const user = await User.create({ name, email });

  return NextResponse.json({ user });
}
