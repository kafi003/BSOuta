import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    // Only admins can create events
    if (session?.user.role !== 'ADMIN') {
      return Response.json(
        { error: 'Unauthorized: Only admins can create events' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      title,
      titleBengali,
      description,
      descriptionBengali,
      startDate,
      endDate,
      location,
      maxAttendees,
      imageUrl,
      culturalType
    } = body;

    if (!title || !description || !startDate || !endDate || !location) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const event = await prisma.event.create({
      data: {
        title,
        titleBengali,
        description,
        descriptionBengali,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        location,
        maxAttendees,
        imageUrl,
        culturalType,
        status: 'UPCOMING'
      }
    });

    return Response.json(event, { status: 201 });
  } catch (error) {
    console.error('Error creating event:', error);
    return Response.json(
      { error: 'Failed to create event' },
      { status: 500 }
    );
  }
}
