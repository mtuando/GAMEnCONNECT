/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ error: 'No login found' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ error: 'Account not found. Please sign up again.' }, { status: 401 });
  }

  const { id } = await params;
  const eventId = parseInt(id, 10);
  const userId = Number(user.id);

  try {
    await prisma.eventParticipant.delete({
      where: {
        eventId_userId: { eventId, userId },
      },
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Leave event failed:', error);
    return NextResponse.json({ error: 'Failed to leave event' }, { status: 400 });
  }
}