import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const eventId = params.id;

    // Check if already registered
    const existing = await prisma.eventRegistration.findUnique({
      where: {
        userId_eventId: {
          userId: session.user.id,
          eventId
        }
      }
    });

    if (existing) {
      return Response.json(
        { error: 'Already registered for this event' },
        { status: 400 }
      );
    }

    const registration = await prisma.eventRegistration.create({
      data: {
        userId: session.user.id,
        eventId,
        attended: false
      }
    });

    return Response.json(registration, { status: 201 });
  } catch (error) {
    console.error('Error registering for event:', error);
    return Response.json(
      { error: 'Failed to register for event' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const eventId = params.id;

    await prisma.eventRegistration.deleteMany({
      where: {
        userId: session.user.id,
        eventId
      }
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error canceling registration:', error);
    return Response.json(
      { error: 'Failed to cancel registration' },
      { status: 500 }
    );
  }
}
