import { NextRequest, NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import { COLLECTIONS, Store } from '@/lib/models';

export async function GET(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const storesCollection = db.collection(COLLECTIONS.stores);

    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');
    const walletAddress = searchParams.get('wallet');

    if (storeId) {
      const store = await storesCollection.findOne({ storeId });
      if (!store) {
        return NextResponse.json({ error: 'Store not found' }, { status: 404 });
      }
      return NextResponse.json(store);
    }

    if (walletAddress) {
      const stores = await storesCollection.find({ walletAddress }).toArray();
      return NextResponse.json(stores);
    }

    const stores = await storesCollection.find({}).toArray();
    return NextResponse.json(stores);
  } catch (error) {
    console.error('Error fetching stores:', error);
    return NextResponse.json({ error: 'Failed to fetch stores' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const db = await connectToDatabase();
    const storesCollection = db.collection(COLLECTIONS.stores);

    const data = await request.json();

    const store: Store = {
      storeId: data.storeId,
      walletAddress: data.walletAddress,
      legalBusinessName: data.legalBusinessName,
      dbaName: data.dbaName,
      website: data.website,
      subscriptionTier: data.subscriptionTier,
      verified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await storesCollection.insertOne(store);
    return NextResponse.json({ ...store, _id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Error creating store:', error);
    return NextResponse.json({ error: 'Failed to create store' }, { status: 500 });
  }
}
