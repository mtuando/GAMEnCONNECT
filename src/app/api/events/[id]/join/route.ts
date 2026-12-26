import { NextResponse, NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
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

  const eventId = Number((await params).id);
  const userId = user.id;

  try {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: { participants: true },
    });

    if (!event) return NextResponse.json({ error: 'Event not found' }, { status: 404 });
    if (event.participants.some((p) => p.userId === userId))
      return NextResponse.json({ error: 'Already joined this event' }, { status: 400 });
    if (event.participants.length >= event.maxParticipants)
      return NextResponse.json({ error: 'Event is at full capacity' }, { status: 400 });

    const participant = await prisma.eventParticipant.create({ data: { eventId, userId } });
    return NextResponse.json({ success: true, participant });
  } catch (error) {
    console.error('Join event failed:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
