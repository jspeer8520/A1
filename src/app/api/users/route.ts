import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { COLLECTIONS, User } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const usersCollection = db.collection(COLLECTIONS.users);

    const { searchParams } = new URL(request.url);
    const walletAddress = searchParams.get('wallet');

    if (walletAddress) {
      const user = await usersCollection.findOne({ walletAddress });
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      return NextResponse.json(user);
    }

    const users = await usersCollection.find({}).toArray();
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const usersCollection = db.collection(COLLECTIONS.users);

    const data = await request.json();

    const user: User = {
      walletAddress: data.walletAddress,
      email: data.email,
      storeName: data.storeName,
      subscriptionTier: data.subscriptionTier || 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await usersCollection.insertOne(user);
    return NextResponse.json({ ...user, _id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
