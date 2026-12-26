import { reactive } from 'vue'

export type AcademicYearNumber = 1 | 2 | 3 | 4
export type ClassPublicationStatus = 'Draft' | 'Published' | 'Unpublished'

export interface AcademicMajor {
  id: number
  name: string
  code: string
}

export interface AcademicGeneration {
  id: number
  majorId: number
  number: number
}

export interface AcademicGroup {
  id: number
  majorId: number
  generationId: number
  year: AcademicYearNumber
}

export interface AcademicSubject {
  id: number
  groupId: number
  name: string
}

export interface AcademicClass {
  id: number
  code: string
  subjectId: number
  teacherIds: number[]
  schedule: string
  color: string
  progress: number
  publicationStatus: ClassPublicationStatus
}

export interface StudentAcademicProfile {
  majorId: number
  generationId: number
  year: AcademicYearNumber
}

export const academicMajors = reactive<AcademicMajor[]>([
  { id: 1, name: 'Information Technology', code: 'IT' },
  { id: 2, name: 'Finance', code: 'FIN' },
  { id: 3, name: 'Electrical Engineering', code: 'EE' },
  { id: 4, name: 'Business Administration', code: 'BA' },
  { id: 5, name: 'General Education', code: 'GE' },
])

export const academicGenerations = reactive<AcademicGeneration[]>([
  { id: 11, majorId: 1, number: 5 },
  { id: 12, majorId: 1, number: 6 },
  { id: 21, majorId: 2, number: 4 },
  { id: 22, majorId: 2, number: 5 },
  { id: 31, majorId: 3, number: 5 },
  { id: 41, majorId: 4, number: 5 },
  { id: 51, majorId: 5, number: 5 },
])

export const academicGroups = reactive<AcademicGroup[]>([
  { id: 111, majorId: 1, generationId: 11, year: 1 },
  { id: 112, majorId: 1, generationId: 11, year: 2 },
  { id: 121, majorId: 1, generationId: 12, year: 1 },
  { id: 214, majorId: 2, generationId: 21, year: 2 },
  { id: 221, majorId: 2, generationId: 22, year: 1 },
  { id: 315, majorId: 3, generationId: 31, year: 1 },
  { id: 415, majorId: 4, generationId: 41, year: 1 },
  { id: 512, majorId: 5, generationId: 51, year: 2 },
])

for (const generation of academicGenerations) {
  for (const year of [1, 2, 3, 4] as const) {
    const exists = academicGroups.some((group) => group.generationId === generation.id && group.year === year)
    if (!exists) academicGroups.push({ id: Math.max(100, ...academicGroups.map((group) => group.id)) + 1, majorId: generation.majorId, generationId: generation.id, year })
  }
}

export const academicSubjects = reactive<AcademicSubject[]>([
  { id: 1001, groupId: 112, name: 'Software Engineering' },
  { id: 1002, groupId: 112, name: 'Database Systems' },
  { id: 1003, groupId: 112, name: 'Networking' },
  { id: 1004, groupId: 112, name: 'Web Development' },
  { id: 1005, groupId: 111, name: 'Introduction to Programming' },
  { id: 1006, groupId: 121, name: 'Web Application Development' },
  { id: 2001, groupId: 214, name: 'Financial Accounting' },
  { id: 2002, groupId: 214, name: 'Business Management' },
  { id: 3001, groupId: 315, name: 'Electrical Circuits' },
  { id: 4001, groupId: 415, name: 'Economics' },
  { id: 5001, groupId: 512, name: 'Academic English' },
])

export const academicClasses = reactive<AcademicClass[]>([
  { id: 1, code: 'IT-G5-Y2-SE', subjectId: 1001, teacherIds: [2], schedule: 'Mon & Wed, 9:00 AM', color: '#3478f6', progress: 72, publicationStatus: 'Published' },
  { id: 2, code: 'IT-G5-Y2-DB', subjectId: 1002, teacherIds: [2, 4], schedule: 'Tue & Thu, 10:30 AM', color: '#7c5ce7', progress: 58, publicationStatus: 'Published' },
  { id: 3, code: 'GE-G5-Y2-EN', subjectId: 5001, teacherIds: [2], schedule: 'Friday, 1:30 PM', color: '#1aa6a6', progress: 84, publicationStatus: 'Published' },
  { id: 4, code: 'IT-G5-Y2-NW', subjectId: 1003, teacherIds: [2], schedule: 'Mon & Thu, 11:00 AM', color: '#e09a37', progress: 46, publicationStatus: 'Published' },
  { id: 5, code: 'IT-G5-Y2-WD', subjectId: 1004, teacherIds: [4], schedule: 'Wed & Fri, 2:00 PM', color: '#1aa6a6', progress: 39, publicationStatus: 'Published' },
  { id: 11, code: 'IT-G5-Y1-IP', subjectId: 1005, teacherIds: [2], schedule: 'Mon & Wed, 9:00 AM', color: '#3478f6', progress: 64, publicationStatus: 'Published' },
  { id: 12, code: 'IT-G5-Y2-SE-B', subjectId: 1001, teacherIds: [2], schedule: 'Tue & Thu, 10:30 AM', color: '#7c5ce7', progress: 78, publicationStatus: 'Published' },
  { id: 13, code: 'IT-G6-Y1-WA', subjectId: 1006, teacherIds: [2], schedule: 'Friday, 1:30 PM', color: '#1aa6a6', progress: 52, publicationStatus: 'Published' },
  { id: 14, code: 'FIN-G5-Y2-FA', subjectId: 2001, teacherIds: [4], schedule: 'Tue & Thu, 1:00 PM', color: '#7c5ce7', progress: 50, publicationStatus: 'Published' },
])

export const studentAcademicProfiles = reactive<Record<number, StudentAcademicProfile>>({
  1: { majorId: 1, generationId: 11, year: 2 },
  3: { majorId: 2, generationId: 21, year: 2 },
  5: { majorId: 1, generationId: 12, year: 1 },
})

export function groupForSubject(subjectId: number) {
  const subject = academicSubjects.find((item) => item.id === subjectId)
  return academicGroups.find((group) => group.id === subject?.groupId)
}

export function classSubject(course: AcademicClass) {
  return academicSubjects.find((subject) => subject.id === course.subjectId)
}

export function classAcademicLabels(course: AcademicClass) {
  const subject = classSubject(course)
  const group = groupForSubject(course.subjectId)
  const major = academicMajors.find((item) => item.id === group?.majorId)
  const generation = academicGenerations.find((item) => item.id === group?.generationId)
  return {
    subject: subject?.name ?? 'Unknown subject',
    major: major?.name ?? 'Unknown major',
    generation: generation ? `Generation ${generation.number}` : 'Unknown generation',
    academicYear: group ? `2026-2027 · Year ${group.year}` : 'Unknown year',
    group,
  }
}

export function classesForStudent(studentId: number) {
  const profile = studentAcademicProfiles[studentId]
  if (!profile) return []
  return academicClasses.filter((course) => {
    if (course.publicationStatus !== 'Published') return false
    const group = groupForSubject(course.subjectId)
    return group?.majorId === profile.majorId && group.generationId === profile.generationId && group.year === profile.year
  })
}

export function classesForTeacher(teacherId: number) {
  return academicClasses.filter((course) => course.teacherIds.includes(teacherId))
}
