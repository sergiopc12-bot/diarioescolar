
import { Student, Class, User, GradeEntry } from './types';

export const MOCK_USER: User = {
  id: 'prof-01',
  nome: 'Prof. Ricardo Almeida',
  email: 'ricardo@escola.gov.br',
  perfil: 'Professor',
  ativo: true
};

export const MOCK_CLASSES: Class[] = [
  { id: 't1', serie: '6º Ano', nome: 'A', disciplina: 'Matemática', turno: 'Matutino', idProfessor: 'prof-01', anoLetivo: 2026 },
  { id: 't2', serie: '7º Ano', nome: 'B', disciplina: 'Matemática', turno: 'Vespertino', idProfessor: 'prof-01', anoLetivo: 2026 },
  { id: 't3', serie: '8º Ano', nome: 'C', disciplina: 'Raciocínio Lógico', turno: 'Matutino', idProfessor: 'prof-01', anoLetivo: 2026 },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', nome: 'Ana Clara Silva', matricula: '2026001', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
  { id: 's2', nome: 'Bruno Oliveira', matricula: '2026002', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
  { id: 's3', nome: 'Carla Souza', matricula: '2026003', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
  { id: 's4', nome: 'Daniel Ferreira', matricula: '2026004', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
  { id: 's5', nome: 'Eduarda Mendes', matricula: '2026005', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
  { id: 's6', nome: 'Fábio Santos', matricula: '2026006', serie: '6º Ano', turma: 'A', turno: 'Matutino', status: 'Ativo' },
];

export const INITIAL_GRADES: GradeEntry[] = MOCK_STUDENTS.map(s => ({
  id: `g-${s.id}-1`,
  idAluno: s.id,
  idTurma: 't1',
  bimestre: 1,
  avaliacao: 0,
  atividades: 0,
  trabalho: 0,
  exame: 0,
  somaBimestre: 0,
  recuperacao: 0,
  somaFinal: 0,
  observacoes: ''
}));
