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

    const logs = await prisma.auditLog.findMany({
      orderBy: { timestamp: 'desc' },
      take: 100
    });

    return Response.json(logs);
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    return Response.json(
      { error: 'Failed to fetch audit logs' },
      { status: 500 }
    );
  }
}
