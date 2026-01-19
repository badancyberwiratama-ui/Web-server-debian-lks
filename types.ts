
export type Level = {
  id: number;
  title: string;
  mission: string;
  story: string;
  question: string;
  options: string[];
  correctAnswer: number;
  correctFeedback: string;
  wrongFeedback: string;
  icon: string;
  bonus?: {
    question: string;
    answer: string;
  };
};

export enum GameState {
  START,
  PLAYING,
  ERROR,
  SUCCESS,
  COMPLETED
}
