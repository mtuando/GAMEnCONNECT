'use client';

import { useSession } from "next-auth/react";
import Link from "next/link";
import { Table, Row, Col, Container, Button } from "react-bootstrap";
import JoinButton from "./JoinButton";
import { useRouter } from "next/navigation";
import eventsJson from "../../../prisma/data/events.json";
import EventDescription from "./eventDescription";
import { useState } from "react";

export type Event = {
	id: number;
	title: string;
	date: Date | string;
	location: string;
	maxParticipants: number;
    participants?: EventParticipant[];
    description?: string;
};

export type EventParticipant = {
  id: number;
  eventId: number;
  userId: number;
};

export default function EventComponent({ events }: { events?: Event[] }) {
    const { data: session } = useSession();
    const router = useRouter();

    const displayEvents = events && events.length > 0 ? events : (eventsJson as Event[]);

    const currentUserId = session?.user?.id ? Number(session.user.id) : undefined;
    
    /**
     * Handles the join operation when a user wants to join an event.
     * @param eventId The ID of the event to join
     * @returns A promise that resolves when the join operation is complete
     */
    const handleJoin = async (eventId: number) => {
        const res = await fetch(`/api/events/${eventId}/join`, 
            { method: 'POST' });
        if (!res.ok) {
            const data = await res.json();
            alert(data.error || 'Failed to join event');
            return;
        }
        router.refresh();
    };

    /**
     * Handles the leave operation when a user wants to leave an event.
     * @param eventId The ID of the event to leave
     * @returns A promise that resolves when the leave operation is complete
     */
    const handleLeave = async (eventId: number) => {
        const res = await fetch(`/api/events/${eventId}/leave`, 
            { method: 'DELETE' });
        if (!res.ok) {
            const data = await res.json();
            alert(data.error || 'Failed to leave event');
            return;
        }
        router.refresh();
    };

    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    console.log('me:', currentUserId, 'event 19:', events?.find((e) => e.id === 19)?.participants);
    
    return (
		<main className="py-2 my-4 mx-4">
			<section>
				<div className="mb-2 flex text-center justify-between">
					<div>
						<h1 className="text-3xl font-bold">Upcoming Events</h1>
						<p className="mt-2 text-gray-600">
							Find activities and play with the community.
						</p>
					</div>
					<Link
						href="/findplayers"
						className="font-medium text-blue-600 hover:underline"
					>
						Find players instead →
					</Link>
				</div>

				{!displayEvents || displayEvents.length === 0 ? (
                    nothing()
                ): (
					<div className="grid gap-6 md:grid-cols-2">
						{
                            <Table striped bordered hover responsive className="mt-3 ml-3 shadow-sm">
                                <thead>
                                    <tr>
                                        <th>Event</th>
                                        <th>Date</th>
                                        <th>Location</th>
                                        <th>Participants</th>
                                        {session && <th>Action</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                        {displayEvents.map((event) => {
                                            const participantList = Array.isArray(event.participants) ? event.participants : [];
                                            const isJoined = currentUserId
                                                ? participantList.some((p) => p.userId === currentUserId)
                                                : false;

                                            return (
                                                <tr key={event.id}>
                                                <td>
                                                    <Button variant="link" className="p-0" title={event.title}
                                                            onClick={() => setSelectedEvent(event)}>
                                                        {event.title}
                                                    </Button>
                                                </td>
                                                <td>{new Date(event.date).toLocaleDateString()}</td>
                                                <td>{event.location}</td>
                                                <td>
                                                    {participantList.length}/{event.maxParticipants}
                                                </td>
                                                    {session && (
                                                        <td>
                                                        <JoinButton
                                                            eventId={event.id}
                                                            isJoined={isJoined}
                                                            onJoin={() => handleJoin(event.id)}
                                                            onLeave={() => handleLeave(event.id)}
                                                        />
                                                    </td>
                                                )}
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </Table>
                        }
					</div>
				)}
			</section>

            <EventDescription
				isOpen={selectedEvent !== null}
				onRequestClose={() => setSelectedEvent(null)}
				description={selectedEvent?.description ?? "No description available."}
                title={selectedEvent?.title ?? ""}
			/>
		</main>
	);
}

function nothing() {
    return (
        <Container className="py-2 mc-4">
            <Row className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
                <Col xs={4} className="text-center">
                    <h2>No events scheduled.</h2>
                    <p className="lead">Please check back later.</p>
                </Col>
            </Row>
        </Container>
    );
}
