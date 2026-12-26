import { reactive } from 'vue'

export interface ClassSharedDocument {
  id: number
  classId: number
  uploaderId: number
  title: string
  category: string
  fileType: 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX' | 'PNG' | 'JPG' | 'JPEG'
  uploadedAt: string
  description: string
  visibility: 'Class-only' | 'Private' | 'Public'
  file?: File
}

export type AssignmentStatus =
  | 'Not Submitted'
  | 'Submitted'
  | 'Pending Review'
  | 'Approved'
  | 'Rejected'

export interface ClassAssignment {
  id: number
  classId: number
  academicGroupId: number
  teacherId: number
  title: string
  instructions: string
  deadline: string
  referenceDocuments: string[]
  publicationStatus: 'Draft' | 'Published'
}

export interface AssignmentSubmission {
  id: number
  assignmentId: number
  studentId: number
  classId: number
  assignmentTitle: string
  fileName: string
  student: string
  className: string
  submittedAt: string
  fileType: 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX'
  status: Exclude<AssignmentStatus, 'Not Submitted'>
  rejectionReason?: string
  file?: File
}

export interface StudentDocument {
  id: number
  title: string
  subject: string
  status: 'Approved' | 'Pending' | 'Rejected' | 'Shared'
  submittedAt: string
  fileType: 'PDF' | 'DOC' | 'DOCX' | 'PPT' | 'PPTX' | 'PNG' | 'JPG' | 'JPEG'
  uploader: string
  visibility: 'Public' | 'Class-only' | 'Private'
  description: string
  downloads: number
  file?: File
}

export interface ActivityItem {
  id: number
  title: string
  description: string
  time: string
  type: 'approved' | 'pending' | 'info'
}

export interface MockNotification {
  id: number
  title: string
  message: string
  time: string
  read: boolean
  recipientId?: number
}

export interface MockUser {
  id: number
  name: string
  email: string
  role: 'Student' | 'Teacher' | 'Admin'
  major: string
  generation: string
  className: string
  status: 'Active' | 'Inactive'
}

export const studentDocuments = reactive<StudentDocument[]>([
  {
    id: 1,
    title: 'UI Requirements Report',
    subject: 'Software Engineering',
    status: 'Approved',
    submittedAt: 'Today, 8:45 AM',
    fileType: 'PDF',
    uploader: 'Sophea Kim',
    visibility: 'Class-only',
    description: 'A short report on the interface requirements for the term project.',
    downloads: 12,
  },
  {
    id: 2,
    title: 'Database Design Assignment',
    subject: 'Database Systems',
    status: 'Pending',
    submittedAt: 'Yesterday, 4:20 PM',
    fileType: 'DOCX',
    uploader: 'Sophea Kim',
    visibility: 'Private',
    description: 'Database schema and relational design assignment.',
    downloads: 0,
  },
  {
    id: 3,
    title: 'Research Presentation',
    subject: 'Academic English',
    status: 'Rejected',
    submittedAt: 'Dec 18, 2026',
    fileType: 'PPT',
    uploader: 'Sophea Kim',
    visibility: 'Private',
    description: 'Presentation draft for the academic research topic.',
    downloads: 0,
  },
])

export const classSharedDocuments = reactive<ClassSharedDocument[]>([
  {
    id: 301,
    classId: 1,
    uploaderId: 2,
    title: 'Software Engineering Notes',
    category: 'Notes',
    fileType: 'PDF',
    uploadedAt: 'Dec 20, 2026',
    description: 'Lecture notes shared with the Software Engineering class.',
    visibility: 'Class-only',
  },
  {
    id: 302,
    classId: 1,
    uploaderId: 2,
    title: 'Assignment 1 Handout',
    category: 'Reference materials',
    fileType: 'PDF',
    uploadedAt: 'Dec 18, 2026',
    description: 'The first Software Engineering class assignment.',
    visibility: 'Class-only',
  },
  {
    id: 303,
    classId: 1,
    uploaderId: 1,
    title: 'Database Exercises',
    category: 'Exercises',
    fileType: 'PDF',
    uploadedAt: 'Dec 15, 2026',
    description: 'Practice exercises shared with this class.',
    visibility: 'Class-only',
  },
  {
    id: 304,
    classId: 2,
    uploaderId: 4,
    title: 'Database Normalization Workbook',
    category: 'Exercises',
    fileType: 'DOCX',
    uploadedAt: 'Dec 19, 2026',
    description: 'Practice workbook shared with the Database Systems class.',
    visibility: 'Class-only',
  },
  {
    id: 305,
    classId: 3,
    uploaderId: 2,
    title: 'Academic Writing Guide',
    category: 'Notes',
    fileType: 'PDF',
    uploadedAt: 'Dec 12, 2026',
    description: 'Writing guidance shared with the Academic English class.',
    visibility: 'Class-only',
  },
])

export const classAssignments = reactive<ClassAssignment[]>([
  {
    id: 401,
    classId: 1,
    academicGroupId: 112,
    teacherId: 2,
    title: 'Software Design Brief',
    instructions: 'Describe the problem, users, and main requirements for your term project.',
    deadline: 'Jan 10, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 402,
    classId: 1,
    academicGroupId: 112,
    teacherId: 2,
    title: 'Assignment 1: Requirements Analysis',
    instructions: 'Submit a requirements analysis with functional and non-functional requirements.',
    deadline: 'Jan 17, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 403,
    classId: 2,
    academicGroupId: 112,
    teacherId: 2,
    title: 'Database Design Assignment',
    instructions: 'Design a normalized relational schema and explain your key relationships.',
    deadline: 'Jan 12, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 404,
    classId: 3,
    academicGroupId: 512,
    teacherId: 2,
    title: 'Research Presentation',
    instructions: 'Prepare a short presentation outlining your research question and sources.',
    deadline: 'Jan 15, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 411,
    classId: 1,
    academicGroupId: 112,
    teacherId: 2,
    title: 'Software Architecture Exercise',
    instructions: 'Describe the main modules and relationships in your term project.',
    deadline: 'Jan 10, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 412,
    classId: 12,
    academicGroupId: 112,
    teacherId: 2,
    title: 'Requirements Analysis',
    instructions: 'Submit the requirements analysis for the term project.',
    deadline: 'Jan 12, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
  {
    id: 413,
    classId: 13,
    academicGroupId: 121,
    teacherId: 2,
    title: 'Web Layout Exercise',
    instructions: 'Build and submit the responsive page layout from class.',
    deadline: 'Jan 15, 2027',
    referenceDocuments: [],
    publicationStatus: 'Published',
  },
])

export const teacherDocuments = reactive<StudentDocument[]>([
  {
    id: 21,
    title: 'Programming Fundamentals Notes',
    subject: 'Introduction to Programming',
    status: 'Approved',
    submittedAt: 'Dec 20, 2026',
    fileType: 'PDF',
    uploader: 'Mr. Sok Dara',
    visibility: 'Class-only',
    description: 'Lecture notes shared with the assigned class.',
    downloads: 32,
  },
  {
    id: 22,
    title: 'Web Development Reading',
    subject: 'Web Application Development',
    status: 'Approved',
    submittedAt: 'Dec 17, 2026',
    fileType: 'DOCX',
    uploader: 'Mr. Sok Dara',
    visibility: 'Public',
    description: 'Introductory reading material for web development students.',
    downloads: 86,
  },
])

export const publicDocuments = reactive<StudentDocument[]>([
  {
    id: 101,
    title: 'Getting Started with Programming',
    subject: 'Introduction to Programming',
    status: 'Approved',
    submittedAt: 'Dec 20, 2026',
    fileType: 'PDF',
    uploader: 'Mr. Sok Dara',
    visibility: 'Public',
    description: 'An introduction to programming concepts, problem solving, and basic algorithms.',
    downloads: 328,
  },
  {
    id: 102,
    title: 'Web Development Reading',
    subject: 'Web Application Development',
    status: 'Approved',
    submittedAt: 'Dec 17, 2026',
    fileType: 'DOCX',
    uploader: 'Mr. Sok Dara',
    visibility: 'Public',
    description: 'Reading material covering the foundations of modern web applications.',
    downloads: 86,
  },
  {
    id: 103,
    title: 'Academic Writing Guide',
    subject: 'Academic English',
    status: 'Approved',
    submittedAt: 'Dec 12, 2026',
    fileType: 'PDF',
    uploader: 'Ms. Chan Maly',
    visibility: 'Public',
    description: 'A practical guide to organizing and presenting academic writing.',
    downloads: 214,
  },
  {
    id: 104,
    title: 'Database Design Basics',
    subject: 'Database Systems',
    status: 'Approved',
    submittedAt: 'Dec 8, 2026',
    fileType: 'PPT',
    uploader: 'Mr. Sok Dara',
    visibility: 'Public',
    description: 'Slides explaining relational database design and normalization basics.',
    downloads: 142,
  },
])

export const approvalItems = reactive<AssignmentSubmission[]>([
  {
    id: 201,
    assignmentId: 411,
    studentId: 1,
    classId: 1,
    assignmentTitle: 'Software Architecture Exercise',
    fileName: 'Software Architecture Exercise.pdf',
    student: 'Sophea Kim',
    className: 'Software Engineering',
    submittedAt: 'Today, 9:12 AM',
    fileType: 'PDF',
    status: 'Pending Review',
  },
  {
    id: 202,
    assignmentId: 412,
    studentId: 1,
    classId: 12,
    assignmentTitle: 'Requirements Analysis',
    fileName: 'Requirements Analysis.docx',
    student: 'Sophea Kim',
    className: 'Software Engineering',
    submittedAt: 'Yesterday, 3:45 PM',
    fileType: 'DOCX',
    status: 'Pending Review',
  },
  {
    id: 203,
    assignmentId: 413,
    studentId: 5,
    classId: 13,
    assignmentTitle: 'Web Layout Exercise',
    fileName: 'Web Layout Exercise.ppt',
    student: 'Dara Chea',
    className: 'Web Application Development',
    submittedAt: 'Dec 21, 2026',
    fileType: 'PPT',
    status: 'Approved',
  },
])

export const mockUsers: MockUser[] = [
  {
    id: 1,
    name: 'Sophea Kim',
    email: 'sophea.kim@example.edu',
    role: 'Student',
    major: 'Information Technology',
    generation: 'Generation 5',
    className: 'IT-G5-Y1',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Mr. Sok Dara',
    email: 'sok.dara@example.edu',
    role: 'Teacher',
    major: 'Information Technology',
    generation: 'Generation 5',
    className: 'IT-G5-Y1',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Vicheka Lim',
    email: 'vicheka.lim@example.edu',
    role: 'Student',
    major: 'Finance',
    generation: 'Generation 4',
    className: 'FIN-G4-Y2',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Ms. Chan Maly',
    email: 'chan.maly@example.edu',
    role: 'Teacher',
    major: 'Information Technology',
    generation: 'Generation 5',
    className: 'IT-G5-Y2',
    status: 'Inactive',
  },
  {
    id: 5,
    name: 'Dara Chea',
    email: 'dara.chea@example.edu',
    role: 'Student',
    major: 'Information Technology',
    generation: 'Generation 6',
    className: 'IT-G6-Y1',
    status: 'Active',
  },
]

export const mockNotifications = reactive<MockNotification[]>([
  {
    id: 1,
    title: 'Assignment approved',
    message: 'Your UI Requirements Report was approved.',
    time: '25 min ago',
    read: false,
  },
  {
    id: 2,
    title: 'New class update',
    message: 'A new reading was added to Database Systems.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 3,
    title: 'Welcome to UniDoc',
    message: 'Your demo workspace is ready to explore.',
    time: 'Yesterday',
    read: true,
  },
])

export const recentActivity: ActivityItem[] = [
  {
    id: 1,
    title: 'Document approved',
    description: 'Your UI Requirements Report was approved.',
    time: '25 min ago',
    type: 'approved',
  },
  {
    id: 2,
    title: 'New assignment',
    description: 'Database Systems posted a new assignment.',
    time: '2 hours ago',
    type: 'info',
  },
  {
    id: 3,
    title: 'Review pending',
    description: 'Database Design Assignment is waiting for review.',
    time: 'Yesterday',
    type: 'pending',
  },
]
