import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    // Only alumni can post jobs
    if (session?.user.role !== 'ALUMNI') {
      return Response.json(
        { error: 'Unauthorized: Only alumni can post jobs' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      title,
      company,
      location,
      jobType,
      description,
      requirements,
      salary,
      applyUrl,
      contactEmail
    } = body;

    if (!title || !company || !location || !description) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const job = await prisma.jobPosting.create({
      data: {
        title,
        company,
        location,
        jobType: jobType || 'Full-time',
        description,
        requirements,
        salary,
        applyUrl,
        contactEmail,
        posterId: session.user.id,
        active: true
      }
    });

    return Response.json(job, { status: 201 });
  } catch (error) {
    console.error('Error creating job:', error);
    return Response.json(
      { error: 'Failed to create job posting' },
      { status: 500 }
    );
  }
}
