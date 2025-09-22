import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  ts: {
    type: Date,
    required: true
  },
  userId: {
    type: String,
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['impression', 'click', 'scroll']
  },
  meta: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  }
});

export default mongoose.model('Event', eventSchema);