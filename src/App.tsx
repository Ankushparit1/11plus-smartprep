import { useState } from 'react';
import { subjects } from './data/questions';
import Welcome from './components/Welcome';
import SubjectSelect from './components/SubjectSelect';
import Quiz from './components/Quiz';
import Results from './components/Results';

type Screen =
  | { name: 'welcome' }
  | { name: 'select' }
  | { name: 'quiz'; subjectId: string; timed: boolean }
  | { name: 'results'; subjectId: string; timed: boolean; score: number; total: number; answers: number[] };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'welcome' });

  const activeSubject =
    screen.name !== 'select' && screen.name !== 'welcome'
      ? subjects.find((s) => s.id === screen.subjectId)
      : undefined;

  return (
    <div className="min-h-screen bg-slate-950">
      {screen.name === 'welcome' && <Welcome onComplete={() => setScreen({ name: 'select' })} />}

      {screen.name === 'select' && (
        <SubjectSelect
          subjects={subjects}
          onSelect={(subjectId, timed) => setScreen({ name: 'quiz', subjectId, timed })}
        />
      )}

      {screen.name === 'quiz' && activeSubject && (
        <Quiz
          subject={activeSubject}
          timed={screen.timed}
          onFinish={(score, total, answers) =>
            setScreen({ name: 'results', subjectId: activeSubject.id, timed: screen.timed, score, total, answers })
          }
          onExit={() => setScreen({ name: 'select' })}
        />
      )}

      {screen.name === 'results' && activeSubject && (
        <Results
          subjectId={activeSubject.id}
          subjectName={activeSubject.name}
          timed={screen.timed}
          questions={activeSubject.questions}
          answers={screen.answers}
          score={screen.score}
          total={screen.total}
          onRetry={() => setScreen({ name: 'quiz', subjectId: activeSubject.id, timed: screen.timed })}
          onChangeSubject={() => setScreen({ name: 'select' })}
        />
      )}
    </div>
  );
}
