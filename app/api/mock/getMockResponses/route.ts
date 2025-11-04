import { NextResponse } from 'next/server';
import mockData from '@/data/barley_mocks.json';

export async function GET() {
  return NextResponse.json(mockData);
}

