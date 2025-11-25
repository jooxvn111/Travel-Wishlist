import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'db.json');

const readData = () => {
  if (!fs.existsSync(dataFilePath)) return [];
  const fileData = fs.readFileSync(dataFilePath, 'utf8');
  return JSON.parse(fileData);
};

const writeData = (data: any[]) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
};

export async function GET() {
  const trips = readData();
  return NextResponse.json(trips);
}

export async function POST(request: Request) {
  const body = await request.json();
  const trips = readData();

  const newTrip = {
    id: Date.now(),
    countryName: body.countryName,
    notes: body.notes,
    budget: Number(body.budget),
    createdAt: new Date().toISOString()
  };

  trips.push(newTrip);
  writeData(trips);

  return NextResponse.json(newTrip);
}