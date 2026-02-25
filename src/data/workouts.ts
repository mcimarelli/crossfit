import { Workout } from '../types';

export const WORKOUTS: Workout[] = [
  {
    id: '1',
    name: 'FRAN',
    type: 'FOR TIME',
    description: 'A classic CrossFit benchmark workout.',
    movements: [
      { name: 'Thrusters', reps: '21-15-9', weight: '95/65 lbs' },
      { name: 'Pull-ups', reps: '21-15-9' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '2',
    name: 'MURPH',
    type: 'FOR TIME',
    description: 'In memory of Navy Lieutenant Michael Murphy.',
    movements: [
      { name: 'Run', reps: '1 Mile' },
      { name: 'Pull-ups', reps: '100' },
      { name: 'Push-ups', reps: '200' },
      { name: 'Air Squats', reps: '300' },
      { name: 'Run', reps: '1 Mile' }
    ],
    category: 'Hero',
    difficulty: 'Elite',
    notes: 'Wear a weight vest (20/14 lbs) if possible.'
  },
  {
    id: '3',
    name: 'CINDY',
    type: 'AMRAP 20',
    description: 'As many rounds as possible in 20 minutes.',
    movements: [
      { name: 'Pull-ups', reps: '5' },
      { name: 'Push-ups', reps: '10' },
      { name: 'Air Squats', reps: '15' }
    ],
    category: 'Benchmark',
    difficulty: 'Intermediate'
  },
  {
    id: '4',
    name: 'HELEN',
    type: '3 ROUNDS FOR TIME',
    description: '3 rounds of running, kettlebell swings, and pull-ups.',
    movements: [
      { name: 'Run', reps: '400m' },
      { name: 'Kettlebell Swings', reps: '21', weight: '24/16 kg' },
      { name: 'Pull-ups', reps: '12' }
    ],
    category: 'Benchmark',
    difficulty: 'Intermediate'
  },
  {
    id: '5',
    name: 'GRACE',
    type: 'FOR TIME',
    description: '30 Clean and Jerks for time.',
    movements: [
      { name: 'Clean and Jerks', reps: '30', weight: '135/95 lbs' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '6',
    name: 'ANNIE',
    type: '50-40-30-20-10',
    description: 'Double-unders and Sit-ups.',
    movements: [
      { name: 'Double-unders', reps: '50-40-30-20-10' },
      { name: 'Sit-ups', reps: '50-40-30-20-10' }
    ],
    category: 'Benchmark',
    difficulty: 'Beginner'
  },
  {
    id: '7',
    name: 'DIANE',
    type: '21-15-9',
    description: 'Deadlifts and Handstand Push-ups.',
    movements: [
      { name: 'Deadlifts', reps: '21-15-9', weight: '225/155 lbs' },
      { name: 'Handstand Push-ups', reps: '21-15-9' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '8',
    name: 'ELIZABETH',
    type: '21-15-9',
    description: 'Cleans and Ring Dips.',
    movements: [
      { name: 'Cleans', reps: '21-15-9', weight: '135/95 lbs' },
      { name: 'Ring Dips', reps: '21-15-9' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '9',
    name: 'FIGHT GONE BAD',
    type: '3 ROUNDS',
    description: '1 minute at each station, 1 minute rest between rounds.',
    movements: [
      { name: 'Wall Balls', reps: '1 min', weight: '20/14 lbs' },
      { name: 'Sumo Deadlift High Pull', reps: '1 min', weight: '75/55 lbs' },
      { name: 'Box Jumps', reps: '1 min', weight: '20"' },
      { name: 'Push Press', reps: '1 min', weight: '75/55 lbs' },
      { name: 'Row (Calories)', reps: '1 min' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '10',
    name: 'LINDA',
    type: '10-9-8-7-6-5-4-3-2-1',
    description: 'The "Three Bars of Death".',
    movements: [
      { name: 'Deadlift', reps: '10-1', weight: '1.5x Bodyweight' },
      { name: 'Bench Press', reps: '10-1', weight: '1x Bodyweight' },
      { name: 'Clean', reps: '10-1', weight: '0.75x Bodyweight' }
    ],
    category: 'Benchmark',
    difficulty: 'Elite'
  },
  {
    id: '11',
    name: 'DT',
    type: '5 ROUNDS FOR TIME',
    description: 'In honor of USAF SSgt Timothy P. Davis.',
    movements: [
      { name: 'Deadlifts', reps: '12', weight: '155/105 lbs' },
      { name: 'Hang Power Cleans', reps: '9', weight: '155/105 lbs' },
      { name: 'Push Jerks', reps: '6', weight: '155/105 lbs' }
    ],
    category: 'Hero',
    difficulty: 'Advanced'
  },
  {
    id: '12',
    name: 'KALSU',
    type: 'FOR TIME',
    description: '100 Thrusters. Every minute on the minute, perform 5 Burpees.',
    movements: [
      { name: 'Thrusters', reps: '100 Total', weight: '135/95 lbs' },
      { name: 'Burpees', reps: '5 EMOM' }
    ],
    category: 'Hero',
    difficulty: 'Elite'
  },
  {
    id: '13',
    name: 'CHAD',
    type: 'FOR TIME',
    description: '1000 Weighted Step-ups.',
    movements: [
      { name: 'Weighted Step-ups', reps: '1000', weight: '45/35 lbs Ruck' }
    ],
    category: 'Hero',
    difficulty: 'Elite'
  },
  {
    id: '14',
    name: 'NANCY',
    type: '5 ROUNDS FOR TIME',
    description: 'Run and Overhead Squats.',
    movements: [
      { name: 'Run', reps: '400m' },
      { name: 'Overhead Squats', reps: '15', weight: '95/65 lbs' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '15',
    name: 'ISABEL',
    type: 'FOR TIME',
    description: '30 Snatches for time.',
    movements: [
      { name: 'Snatches', reps: '30', weight: '135/95 lbs' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '16',
    name: 'JACKIE',
    type: 'FOR TIME',
    description: 'Row, Thrusters, and Pull-ups.',
    movements: [
      { name: 'Row', reps: '1000m' },
      { name: 'Thrusters', reps: '50', weight: '45/35 lbs' },
      { name: 'Pull-ups', reps: '30' }
    ],
    category: 'Benchmark',
    difficulty: 'Intermediate'
  },
  {
    id: '17',
    name: 'KAREN',
    type: 'FOR TIME',
    description: '150 Wall Balls for time.',
    movements: [
      { name: 'Wall Balls', reps: '150', weight: '20/14 lbs' }
    ],
    category: 'Benchmark',
    difficulty: 'Intermediate'
  },
  {
    id: '18',
    name: 'MARY',
    type: 'AMRAP 20',
    description: 'Handstand push-ups, Pistols, and Pull-ups.',
    movements: [
      { name: 'Handstand Push-ups', reps: '5' },
      { name: 'Pistol Squats', reps: '10' },
      { name: 'Pull-ups', reps: '15' }
    ],
    category: 'Benchmark',
    difficulty: 'Advanced'
  },
  {
    id: '19',
    name: 'THE SEVEN',
    type: '7 ROUNDS FOR TIME',
    description: 'A brutal hero workout.',
    movements: [
      { name: 'Handstand Push-ups', reps: '7' },
      { name: 'Thrusters', reps: '7', weight: '135/95 lbs' },
      { name: 'Knees-to-Elbows', reps: '7' },
      { name: 'Deadlifts', reps: '7', weight: '245/165 lbs' },
      { name: 'Burpees', reps: '7' },
      { name: 'Kettlebell Swings', reps: '7', weight: '2 pood' },
      { name: 'Pull-ups', reps: '7' }
    ],
    category: 'Hero',
    difficulty: 'Elite'
  },
  {
    id: '20',
    name: 'BADGER',
    type: '3 ROUNDS FOR TIME',
    description: 'In honor of Navy Chief Petty Officer Mark Carter.',
    movements: [
      { name: 'Squat Cleans', reps: '30', weight: '95/65 lbs' },
      { name: 'Pull-ups', reps: '30' },
      { name: 'Run', reps: '800m' }
    ],
    category: 'Hero',
    difficulty: 'Advanced'
  }
];
