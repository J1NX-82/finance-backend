import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import { prisma } from './config/db';

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    // Attempt database connection
    await prisma.$connect();
    console.log('✅ Connected to database successfully');

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start the server');
    console.error(error);
    process.exit(1);
  }
}

bootstrap();
