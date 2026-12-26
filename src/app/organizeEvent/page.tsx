'use client';

import React, { useState } from 'react';
import { Button, Form} from 'react-bootstrap';
import { addEvent } from '@/lib/dbActions';
import { useRouter } from 'next/navigation';

const minParticipants = 1;

export default function OrganizeEventPage() {
  const router = useRouter();
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    date: new Date().toLocaleString('sv-SE', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    }).replace(' ', 'T'),
    location: '',
    maxParticipants: minParticipants,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEventData((prevData) => ({
      ...prevData,
      [name]: name === 'maxParticipants' ? Math.max(minParticipants, Number(value)) : value,

    }));
  };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addEvent({ ...eventData, date: new Date(eventData.date).toISOString() });
            alert('Event created!');
            setEventData({ title: '', description: '', date: '', location: '', maxParticipants: 0 });
            router.push('/events');
            router.refresh(); // so the new event shows in the list
        } catch {
            alert('Could not create the event. The title may already be taken.');
        }
    };

  const isFormValid = eventData.title && eventData.date && eventData.location && eventData.maxParticipants > 0;

  return (
    <div className="container mx-auto mt-5 col-md-8 col-lg-6">
      <h1>Organize Event</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="title">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={eventData.title}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group controlId="description">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            name="description"
            value={eventData.description}
            onChange={handleChange}
            placeholder="Things that will happen in the event, rules, etc..."
          />
        </Form.Group>

        <Form.Group controlId="date">
          <Form.Label>Date</Form.Label>
          <Form.Control
            type="datetime-local"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group controlId="location">
          <Form.Label>Location</Form.Label>
          <Form.Control
            type="text"
            name="location"
            value={eventData.location}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group controlId="maxParticipants">
          <Form.Label>Max Participants</Form.Label>
          <Form.Control
            type="number"
            name="maxParticipants"
            value={eventData.maxParticipants}
            onChange={handleChange}
            required
        />
        </Form.Group>

        <Button type="submit" className="mt-3" disabled={!isFormValid}>
          Organize Event
        </Button>
      </Form>
    </div>
  );
}