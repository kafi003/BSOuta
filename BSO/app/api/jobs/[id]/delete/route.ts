import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';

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

    const jobId = params.id;

    // Verify ownership
    const job = await prisma.jobPosting.findUnique({
      where: { id: jobId }
    });

    if (!job) {
      return Response.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    if (job.posterId !== session.user.id && session.user.role !== 'ADMIN') {
      return Response.json(
        { error: 'Unauthorized: Can only delete your own jobs' },
        { status: 403 }
      );
    }

    await prisma.jobPosting.delete({
      where: { id: jobId }
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error deleting job:', error);
    return Response.json(
      { error: 'Failed to delete job' },
      { status: 500 }
    );
  }
}
