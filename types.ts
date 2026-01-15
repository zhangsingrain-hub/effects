
export interface Chapter {
  id: number;
  title: string;
  content: string[];
  requirements: string;
  focus: string;
  difficulty: string;
  theoryHours: number;
  labHours: number;
}

export interface CourseMetadata {
  name: string;
  code: string;
  credits: number;
  totalHours: number;
  labHours: number;
  prerequisites: string[];
  category: string;
  semester: string;
  targetMajor: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
