import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'data', 'portfolio.json');
  const fileData = fs.readFileSync(filePath, 'utf8');
  return NextResponse.json(JSON.parse(fileData));
}

export async function POST(request) {
  try {
    const newData = await request.json();
    const filePath = path.join(process.cwd(), 'data', 'portfolio.json');
    fs.writeFileSync(filePath, JSON.stringify(newData, null, 2));
    return NextResponse.json({ message: 'Data updated successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update data' }, { status: 500 });
  }
}
