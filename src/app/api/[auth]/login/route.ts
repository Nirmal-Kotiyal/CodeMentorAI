// app/api/users/route.ts
import { connectToDatabase } from '@/db/db';
import User from '@/models/users';
import { NextResponse } from 'next/server';


export async function POST(req: Request) {
  await connectToDatabase();

  const { password, email } = await req.json();
  const user = await User.findOne({ password, email });
  if(!user){
    return NextResponse.json({ success: false, user });
  }
  return NextResponse.json({ user, success: true });
}
