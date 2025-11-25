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

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const trips = readData();
  const trip = trips.find((t: any) => t.id === Number(id));
  
  if (!trip) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(trip);
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  let trips = readData();
  trips = trips.filter((t: any) => t.id !== Number(id));
  writeData(trips);
  
  return NextResponse.json({ message: "Deleted" });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const body = await request.json();
  const trips = readData();
  const index = trips.findIndex((t: any) => t.id === Number(id));

  if (index === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  trips[index] = {
    ...trips[index],
    countryName: body.countryName,
    notes: body.notes,
    budget: Number(body.budget)
  };

  writeData(trips);
  return NextResponse.json(trips[index]);
}