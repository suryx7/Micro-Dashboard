import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Event from '../models/Event.js';

dotenv.config();

const sampleEvents = [
  {"ts":"2025-09-01T10:00:00Z","userId":"u1","action":"impression","meta":{"page":"home"}},
  {"ts":"2025-09-01T10:00:02Z","userId":"u1","action":"click","meta":{"target":"hero-cta"}},
  {"ts":"2025-09-01T10:01:12Z","userId":"u2","action":"impression","meta":{"page":"home"}},
  {"ts":"2025-09-01T10:01:14Z","userId":"u2","action":"scroll","meta":{"depth":"50%"}},
  {"ts":"2025-09-01T10:02:41Z","userId":"u3","action":"impression","meta":{"page":"pricing"}},
  {"ts":"2025-09-01T10:02:45Z","userId":"u3","action":"click","meta":{"target":"pricing-cta"}},
  {"ts":"2025-09-01T10:03:10Z","userId":"u1","action":"scroll","meta":{"depth":"90%"}},
  {"ts":"2025-09-01T10:04:00Z","userId":"u2","action":"click","meta":{"target":"hero-cta"}}
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Event.deleteMany({});
    console.log('Cleared existing events');

    const events = await Event.insertMany(sampleEvents);
    console.log(`Seeded ${events.length} events`);

    await mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();