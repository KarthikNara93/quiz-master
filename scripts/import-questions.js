import "dotenv/config";
import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function importQuestions() {
  try {
    console.log('Starting question import...');

    // Clear existing data
    await prisma.question.deleteMany({});
    await prisma.quiz.deleteMany({});
    await prisma.genre.deleteMany({});
    console.log('Cleared existing quiz data.');


    const questionBankPath = path.join(process.cwd(), 'Question_bank');

    // Get all genre directories
    const genres = fs.readdirSync(questionBankPath, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const genreName of genres) {
      console.log(`Processing genre: ${genreName}`);

      // Create or find genre
      let genre = await prisma.genre.findUnique({
        where: { id: genreName }
      });

      if (!genre) {
        genre = await prisma.genre.create({
          data: {
            id: genreName,
            name: genreName,
            description: `${genreName} quiz questions`,
            icon: 'book-open',
            color: '#3B82F6',
          }
        });
        console.log(`Created genre: ${genreName}`);
      }

      const genrePath = path.join(questionBankPath, genreName);

      // Process each difficulty file
      const difficulties = ['easy', 'medium', 'hard'];

      for (const difficulty of difficulties) {
        const filePath = path.join(genrePath, `${difficulty}.txt`);

        if (!fs.existsSync(filePath)) {
          console.log(`File not found: ${filePath}`);
          continue;
        }

        console.log(`Processing ${genreName}/${difficulty}.txt`);

        const fileContent = fs.readFileSync(filePath, 'utf8');
        const questions = JSON.parse(fileContent);

        // Create quiz for this genre and difficulty
        const quizId = `${genre.id}-${difficulty}`;
        let quiz = await prisma.quiz.findUnique({
          where: { id: quizId }
        });

        if (!quiz) {
          quiz = await prisma.quiz.create({
            data: {
              id: quizId,
              title: `${genreName} - ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}`,
              description: `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} level ${genreName} questions`,
              genreId: genre.id,
              difficulty: difficulty,
              timeLimit: difficulty === 'easy' ? 20 : difficulty === 'medium' ? 25 : 30,
              pointsMultiplier: difficulty === 'easy' ? 1.0 : difficulty === 'medium' ? 1.2 : 1.5,
              createdBy: 'admin',
            }
          });
          console.log(`Created quiz: ${quiz.title}`);
        }

        // Add questions to the quiz
        for (const q of questions) {
          await prisma.question.create({
            data: {
              text: q.question,
              options: JSON.stringify(q.options),
              correctAnswer: q.options.indexOf(q.answer),
              explanation: q.explanation,
              points: difficulty === 'easy' ? 100 : difficulty === 'medium' ? 120 : 150,
              quizId: quiz.id,
            }
          });
        }

        console.log(`Imported ${questions.length} ${difficulty} questions for ${genreName}`);
      }
    }

    console.log('Question import completed successfully!');
  } catch (error) {
    console.error('Error importing questions:', error);
  } finally {
    await prisma.$disconnect();
  }
}

importQuestions();
