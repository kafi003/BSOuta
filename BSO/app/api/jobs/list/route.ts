import { prisma } from '@/lib/prisma';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const jobs = await prisma.jobPosting.findMany({
      where: {
        active: true
      },
      include: {
        poster: {
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return Response.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return Response.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}
