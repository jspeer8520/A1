import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { COLLECTIONS, SubscriptionEvent } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const eventsCollection = db.collection(COLLECTIONS.subscriptionEvents);

    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');
    const walletAddress = searchParams.get('wallet');

    if (storeId) {
      const events = await eventsCollection.find({ storeId }).toArray();
      return NextResponse.json(events);
    }

    if (walletAddress) {
      const events = await eventsCollection.find({ walletAddress }).toArray();
      return NextResponse.json(events);
    }

    const events = await eventsCollection.find({}).toArray();
    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching subscription events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const eventsCollection = db.collection(COLLECTIONS.subscriptionEvents);

    const data = await request.json();

    const event: SubscriptionEvent = {
      type: data.type,
      storeId: data.storeId,
      walletAddress: data.walletAddress,
      fromTier: data.fromTier,
      toTier: data.toTier,
      timestamp: new Date(),
      txHash: data.txHash,
    };

    const result = await eventsCollection.insertOne(event);
    return NextResponse.json({ ...event, _id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Error creating subscription event:', error);
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 });
  }
}
