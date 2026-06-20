export type SectionId =
  | 'dashboard'
  | 'overview'
  | 'sdlc'
  | 'requirements'
  | 'stories'
  | 'gherkin'
  | 'backlog'
  | 'architecture'
  | 'solidPatterns'
  | 'uml'
  | 'er'
  | 'flows';

export type MoscowPriority = 'Must' | 'Should' | 'Could' | 'Won\'t';

export type Requirement = {
  id: string;
  title: string;
  type: 'Funcional' | 'No funcional';
  priority: MoscowPriority;
  status: 'Validado' | 'Pendiente' | 'En revision';
  description: string;
  acceptanceCriterion: string;
};

export type UserStory = {
  id: string;
  role: string;
  goal: string;
  benefit: string;
  priority: MoscowPriority;
  acceptanceCriteria: string[];
};

export type BacklogItem = {
  id: string;
  title: string;
  sprint: string;
  effort: number;
  priority: MoscowPriority;
  status: 'Por hacer' | 'En progreso' | 'Listo';
};

export type FlowStep = {
  title: string;
  owner: string;
  description: string;
};
