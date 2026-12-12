export type Project = {
  number: string
  name: string
  category: string
  image: string
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    image: '/project-03.jpg',
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    image: '/project-02.jpg',
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    image: '/project-01.jpg',
  },
]
