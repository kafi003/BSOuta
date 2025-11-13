import { prisma } from '@/lib/prisma';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const events = await prisma.event.findMany({
      where: {
        status: 'UPCOMING'
      },
      include: {
        _count: {
          select: { registrations: true }
        }
      },
      orderBy: {
        startDate: 'asc'
      }
    });

    return Response.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    return Response.json(
      { error: 'Failed to fetch events' },
      { status: 500 }
    );
  }
}
