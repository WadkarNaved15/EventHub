import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as dotenv from 'dotenv';
import UserRouter  from '../backend/routes/users.js';
import PerformerRouter from '../backend/routes/performers.js';
import PerformerRequestRouter from '../backend/routes/admin/performerRequest.js';
import pool from '../backend/utils/database.js';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const app = express();
dotenv.config()
const angularApp = new AngularNodeAppEngine();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/**', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use('/**', (req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});



app.get('/api/events', (req, res) => {
  const events = [
    {
      id: 1,
      name: "Tech Conference 2023",
      date: "2023-09-15",
      time: "09:00 AM",
      location: "San Francisco, CA",
      image: "https://picsum.photos/id/1/200/300",
      summary: "Join us for the biggest tech conference of the year, featuring keynotes from industry leaders and hands-on workshops.",
      description: "",
      price: 10,
      category: "Technology",
      availableTickets: true,
      availableTicketsCount:20
    },
    {
      "id": 2,
      "name": "Summer Music Festival",
      "date": "2023-07-22",
      "time": "02:00 PM",
      "location": "Austin, TX",
      "image": "https://picsum.photos/id/2/200/300",
      "summary": "A three-day music extravaganza featuring top artists from around the world. Don't miss this unforgettable experience!",
      "description": "",
      "price": 0,
      "category": "Music",
      "availableTickets": true,
      "availableTicketsCount":20
    },
    {
      "id": 3,
      "name": "Food & Wine Expo",
      "date": "2023-08-05",
      "time": "11:00 AM",
      "location": "New York, NY",
      "image": "https://picsum.photos/id/3/200/300",
      "summary": "Indulge in culinary delights and exquisite wines from renowned chefs and sommeliers at this premier gastronomic event.",
      "description": "",
      "price": 0,
      "category": "Food & Drink",
      "availableTickets": true,
      "availableTicketsCount":20
    },
    {
      "id": 4,
      "name": "International Film Festival",
      "date": "2023-10-10",
      "time": "06:00 PM",
      "location": "Los Angeles, CA",
      "image": "https://picsum.photos/id/4/200/300",
      "summary": "Celebrate the art of cinema with screenings of award-winning films from across the globe, plus Q&A sessions with directors and actors.",
      "description": "",
      "price": 0,
      "category": "Arts & Culture",
      "availableTickets": true,
      "availableTicketsCount":20
    },
    {
      "id": 5,
      "name": "Marathon for Charity",
      "date": "2023-11-05",
      "time": "07:00 AM",
      "location": "Chicago, IL",
      "image": "https://picsum.photos/id/5/200/300",
      "summary": "Run for a cause! Join thousands of participants in this annual marathon to raise funds for local charities.",
      "description": "",
      "price": 0,
      "category": "Sports",
      "availableTickets": true,
      "availableTicketsCount":20
    }
  ]  
  res.json(events);
});

app.get('/api/events/:id', (req, res) => {
  const eventId = req.params.id;
  const events = [
      {
        "id": 1,
        "name": "Tech Conference 2023",
        "date": "2023-09-15",
        "time": "09:00 AM",
        "location": "San Francisco, CA",
        "image": "https://picsum.photos/id/1/200/300",
        "summary": "Join us for the biggest tech conference of the year, featuring keynotes from industry leaders and hands-on workshops.",
        "description": "",
        "price": 50,
        "category": "Technology",
        "availableTickets": true,
        "availableTicketsCount":20
      },
      {
        "id": 2,
        "name": "Summer Music Festival",
        "date": "2023-07-22",
        "time": "02:00 PM",
        "location": "Austin, TX",
        "image": "https://picsum.photos/id/2/200/300",
        "summary": "A three-day music extravaganza featuring top artists from around the world. Don't miss this unforgettable experience!",
        "description": "",
        "price": 0,
        "category": "Music",
        "availableTickets": true,
        "availableTicketsCount":20
      },
      {
        "id": 3,
        "name": "Food & Wine Expo",
        "date": "2023-08-05",
        "time": "11:00 AM",
        "location": "New York, NY",
        "image": "https://picsum.photos/id/3/200/300",
        "summary": "Indulge in culinary delights and exquisite wines from renowned chefs and sommeliers at this premier gastronomic event.",
        "description": "",
        "price": 0,
        "category": "Food & Drink",
        "availableTickets": true,
        "availableTicketsCount":20
      },
      {
        "id": 4,
        "name": "International Film Festival",
        "date": "2023-10-10",
        "time": "06:00 PM",
        "location": "Los Angeles, CA",
        "image": "https://picsum.photos/id/4/200/300",
        "summary": "Celebrate the art of cinema with screenings of award-winning films from across the globe, plus Q&A sessions with directors and actors.",
        "description": "",
        "price": 0,
        "category": "Arts & Culture",
        "availableTickets": true,
        "availableTicketsCount":20
      },
      {
        "id": 5,
        "name": "Marathon for Charity",
        "date": "2023-11-05",
        "time": "07:00 AM",
        "location": "Chicago, IL",
        "image": "https://picsum.photos/id/5/200/300",
        "summary": "Run for a cause! Join thousands of participants in this annual marathon to raise funds for local charities.",
        "description": "",
        "price": 0,
        "category": "Sports",
        "availableTickets": true,
        "availableTicketsCount":20
      }
    ]
  const event = events.find((event) => event.id === +eventId);
  if (event) {
    res.json(event);
  } else {
    res.status(404).send('Event not found');
  }
})

app.get('/event-types', async (req, res) => {
  try {
    const eventTypes = await pool.query('SELECT id, name, description FROM event_types');
    res.json(eventTypes.rows);
  } catch (error) {
    console.error('Error fetching event types:', error);
    res.status(500).json({ error: 'Failed to fetch event types' });
  }
})


/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * The request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createNodeRequestHandler(app);
