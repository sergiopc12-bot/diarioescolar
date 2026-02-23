
export type UserProfile = 'Admin' | 'Coordenação' | 'Professor';

export interface User {
  id: string;
  nome: string;
  email: string;
  perfil: UserProfile;
  ativo: boolean;
}

export interface Student {
  id: string;
  nome: string;
  matricula: string;
  serie: string;
  turma: string;
  turno: 'Matutino' | 'Vespertino';
  status: 'Ativo' | 'Transferido' | 'Inativo';
}

export interface GradeEntry {
  id: string;
  idAluno: string;
  idTurma: string;
  bimestre: 1 | 2 | 3 | 4;
  avaliacao: number;
  atividades: number;
  trabalho: number;
  exame: number;
  somaBimestre: number;
  recuperacao: number;
  somaFinal: number;
  observacoes: string;
}

export interface Class {
  id: string;
  serie: string;
  nome: string;
  disciplina: string;
  turno: 'Matutino' | 'Vespertino';
  idProfessor: string;
  anoLetivo: number;
}
