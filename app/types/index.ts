export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
  tags?: string[];
  notebookId?: string;
  color?: string;
  pinned?: boolean;
  archived?: boolean;
}

export interface Notebook {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  updatedAt: number;
  color?: string;
}

export interface Tag {
  id: string;
  name: string;
  color?: string;
}
