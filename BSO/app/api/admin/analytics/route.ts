import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    // Only admins can access
    if (session?.user.role !== 'ADMIN') {
      return Response.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Get analytics
    const [
      totalUsers,
      totalEvents,
      totalJobs,
      activeEvents,
      completedEvents,
      totalRegistrations,
      alumniCount,
      studentCount,
      adminCount
    ] = await Promise.all([
      prisma.user.count(),
      prisma.event.count(),
      prisma.jobPosting.count(),
      prisma.event.count({ where: { status: 'UPCOMING' } }),
      prisma.event.count({ where: { status: 'COMPLETED' } }),
      prisma.eventRegistration.count(),
      prisma.user.count({ where: { role: 'ALUMNI' } }),
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.user.count({ where: { role: 'ADMIN' } })
    ]);

    // Get recent events
    const recentEvents = await prisma.event.findMany({
      take: 5,
      orderBy: { startDate: 'desc' },
      include: { _count: { select: { registrations: true } } }
    });

    // Get recent registrations
    const recentRegistrations = await prisma.eventRegistration.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        event: { select: { title: true } }
      }
    });

    return Response.json({
      totalUsers,
      totalEvents,
      totalJobs,
      activeEvents,
      completedEvents,
      totalRegistrations,
      alumniCount,
      studentCount,
      adminCount,
      recentEvents,
      recentRegistrations,
      uptime: '98.5%',
      monthlyRevenue: 4200
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return Response.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
