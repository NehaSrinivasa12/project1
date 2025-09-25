import React from 'react';
import type { Subject } from './types';

export const AVATARS = [
  { id: 1, url: 'https://picsum.photos/seed/avatar1/100' },
  { id: 2, url: 'https://picsum.photos/seed/avatar2/100' },
  { id: 3, url: 'https://picsum.photos/seed/avatar3/100' },
  { id: 4, url: 'https://picsum.photos/seed/avatar4/100' },
  { id: 5, url: 'https://picsum.photos/seed/avatar5/100' },
  { id: 6, url: 'https://picsum.photos/seed/avatar6/100' },
];

export const POINTS_FOR_AVATAR = 500;

const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>;
const FlaskIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6"></path><path d="M10 9h4"></path><path d="M10 3v6l-4 11h12l-4-11V3Z"></path></svg>;
const SigmaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 7V4H6v3"></path><path d="M18 17v3H6v-3"></path><path d="M6 12h12"></path><path d="m6 7 12 10"></path><path d="m6 17 12-10"></path></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>;
const AtomIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"></path><path d="M3.8 20.2c-2.04-2.03-.02-7.36 4.5-11.9 4.54-4.52 9.87-6.54 11.9-4.5 2.04 2.03.02 7.36-4.5 11.9-4.54 4.52-9.87-6.54-11.9-4.5Z"></path></svg>;
const DnaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 15c6.667-6 13.333 0 20-6"></path><path d="M2 9c6.667 6 13.333 0 20 6"></path></svg>;


const dummyQuiz = (topic: string) => [
  { question: `What is a key concept in ${topic}?`, options: ['Option A', 'Option B', 'Option C'], correctAnswer: 'Option A' },
  { question: `Which of these relates to ${topic}?`, options: ['Option X', 'Option Y', 'Option Z'], correctAnswer: 'Option Y' },
];

const videoUrl = 'https://www.youtube.com/embed/videoseries?list=PL687_nS-d1b-z22y8vifLqK3Ie1s_a5fx';

const commonSubjects6to8 = [
  { name: 'Mathematics', icon: <SigmaIcon />, description: 'Numbers, shapes, and problem-solving.', videoUrl, quiz: dummyQuiz('Mathematics') },
  { name: 'Science', icon: <FlaskIcon />, description: 'Exploring the natural world, from plants to planets.', videoUrl, quiz: dummyQuiz('Science') },
  { name: 'Social Science', icon: <GlobeIcon />, description: 'Learn about history, geography, and our society.', videoUrl, quiz: dummyQuiz('Social Science') },
  { name: 'English', icon: <BookIcon />, description: 'Improve your reading, writing, and grammar skills.', videoUrl, quiz: dummyQuiz('English') },
  { name: 'Hindi', icon: <BookIcon />, description: 'Master the Hindi language and its literature.', videoUrl, quiz: dummyQuiz('Hindi') },
  { name: 'Sanskrit', icon: <BookIcon />, description: 'Discover the ancient language of Sanskrit.', videoUrl, quiz: dummyQuiz('Sanskrit') },
];

const commonSubjects9to10 = [
  { name: 'Mathematics', icon: <SigmaIcon />, description: 'Delve into algebra, geometry, and trigonometry.', videoUrl, quiz: dummyQuiz('Mathematics') },
  { name: 'Science', icon: <FlaskIcon />, description: 'Physics, Chemistry, and Biology fundamentals.', videoUrl, quiz: dummyQuiz('Science') },
  { name: 'Social Science', icon: <GlobeIcon />, description: 'Indian history, world events, and civics.', videoUrl, quiz: dummyQuiz('Social Science') },
  { name: 'English', icon: <BookIcon />, description: 'Advanced literature analysis and composition.', videoUrl, quiz: dummyQuiz('English') },
  { name: 'Hindi', icon: <BookIcon />, description: 'Advanced Hindi grammar and literary works.', videoUrl, quiz: dummyQuiz('Hindi') },
  { name: 'Computer Applications', icon: <BookIcon />, description: 'Learn the basics of computers and IT.', videoUrl, quiz: dummyQuiz('Computer Applications') },
];

const scienceSubjects11to12 = [
    { name: 'Physics', icon: <AtomIcon />, description: 'Understand the laws of motion, energy, and the universe.', videoUrl, quiz: dummyQuiz('Physics') },
    { name: 'Chemistry', icon: <FlaskIcon />, description: 'Explore atoms, molecules, and chemical reactions.', videoUrl, quiz: dummyQuiz('Chemistry') },
    { name: 'Mathematics', icon: <SigmaIcon />, description: 'Advanced calculus, algebra, and vectors.', videoUrl, quiz: dummyQuiz('Mathematics') },
    { name: 'Biology', icon: <DnaIcon />, description: 'The study of life, from microorganisms to ecosystems.', videoUrl, quiz: dummyQuiz('Biology') },
    { name: 'English', icon: <BookIcon />, description: 'Core English language and literature skills.', videoUrl, quiz: dummyQuiz('English') },
    { name: 'Computer Science', icon: <BookIcon />, description: 'Programming, data structures, and algorithms.', videoUrl, quiz: dummyQuiz('Computer Science') },
];

export const SUBJECT_DATA: { [key: number]: Subject[] } = {
  6: commonSubjects6to8,
  7: commonSubjects6to8,
  8: commonSubjects6to8,
  9: commonSubjects9to10,
  10: commonSubjects9to10,
  11: scienceSubjects11to12,
  12: scienceSubjects11to12,
};
