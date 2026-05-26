import express, { Request, Response, NextFunction } from 'express';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware to parse JSON bodies
app.use(express.json());

// Simple logging middleware to display API requests on the console (as requested by test spec)
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Interface for Note schema
interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

// In-memory data store for Notes
let notes: Note[] = [
  {
    id: '1',
    title: 'Welcome Note',
    content: 'This is an in-memory Notes API built with Express and TypeScript.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Developer Test',
    content: 'Remember to record a video demonstrating the CRUD operations of this API.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Helper to generate IDs
const generateId = (): string => Math.random().toString(36).substring(2, 9);

// 1. GET /notes - Retrieve all notes
app.get('/notes', (req: Request, res: Response) => {
  res.status(200).json(notes);
});

// 2. GET /notes/:id - Retrieve a specific note by ID
app.get('/notes/:id', (req: Request, res: Response) => {
  const note = notes.find(n => n.id === req.params.id);
  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.status(200).json(note);
});

// 3. POST /notes - Create a new note
app.post('/notes', (req: Request, res: Response) => {
  const { title, content } = req.body;

  if (!title || typeof title !== 'string') {
    res.status(400).json({ error: 'Title is required and must be a string' });
    return;
  }

  if (!content || typeof content !== 'string') {
    res.status(400).json({ error: 'Content is required and must be a string' });
    return;
  }

  const newNote: Note = {
    id: generateId(),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  notes.push(newNote);
  console.log(`[Notes Store] Created Note ID: ${newNote.id} - Title: "${newNote.title}"`);
  res.status(201).json(newNote);
});

// 4. PUT /notes/:id - Update an existing note
app.put('/notes/:id', (req: Request, res: Response) => {
  const { title, content } = req.body;
  const noteIndex = notes.findIndex(n => n.id === req.params.id);

  if (noteIndex === -1) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  if (title !== undefined && typeof title !== 'string') {
    res.status(400).json({ error: 'Title must be a string' });
    return;
  }

  if (content !== undefined && typeof content !== 'string') {
    res.status(400).json({ error: 'Content must be a string' });
    return;
  }

  const existingNote = notes[noteIndex];
  const updatedNote: Note = {
    ...existingNote,
    title: title !== undefined ? title : existingNote.title,
    content: content !== undefined ? content : existingNote.content,
    updatedAt: new Date().toISOString()
  };

  notes[noteIndex] = updatedNote;
  console.log(`[Notes Store] Updated Note ID: ${updatedNote.id} - Title: "${updatedNote.title}"`);
  res.status(200).json(updatedNote);
});

// 5. DELETE /notes/:id - Delete a note by ID
app.delete('/notes/:id', (req: Request, res: Response) => {
  const noteIndex = notes.findIndex(n => n.id === req.params.id);

  if (noteIndex === -1) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  const deletedNote = notes.splice(noteIndex, 1)[0];
  console.log(`[Notes Store] Deleted Note ID: ${deletedNote.id} - Title: "${deletedNote.title}"`);
  res.status(200).json({ message: 'Note successfully deleted', deletedNote });
});

// Catch-all route handler for 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
  console.log('===================================================');
  console.log(`  Notes CRUD API Server is running on port ${PORT}`);
  console.log(`  Access it at http://localhost:${PORT}/notes`);
  console.log('===================================================');
});
