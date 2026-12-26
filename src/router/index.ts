import { createRouter, createWebHistory } from 'vue-router'
import MyClasses from '@/pages/student/MyClasses.vue'
import ClassDocuments from '@/pages/student/ClassDocuments.vue'
import StudentDashboard from '@/pages/student/StudentDashboard.vue'
import DocumentsPage from '@/pages/shared/DocumentsPage.vue'
import ProfileSettings from '@/pages/shared/ProfileSettings.vue'
import UploadDocument from '@/pages/shared/UploadDocument.vue'
import AssignmentApproval from '@/pages/teacher/AssignmentApproval.vue'
import TeacherDashboard from '@/pages/teacher/TeacherDashboard.vue'
import ClassManagement from '@/pages/teacher/ClassManagement.vue'
import AssignmentManagement from '@/pages/teacher/AssignmentManagement.vue'
import AcademicManagement from '@/pages/admin/AcademicManagement.vue'
import AdminDashboard from '@/pages/admin/AdminDashboard.vue'
import DocumentManagement from '@/pages/admin/DocumentManagement.vue'
import UserManagement from '@/pages/admin/UserManagement.vue'
import DemoLogin from '@/pages/guest/DemoLogin.vue'
import GuestHome from '@/pages/guest/GuestHome.vue'
import NotFoundPage from '@/pages/guest/NotFoundPage.vue'
import PublicDocumentDetails from '@/pages/guest/PublicDocumentDetails.vue'
import PublicDocuments from '@/pages/guest/PublicDocuments.vue'
import StudentRegistration from '@/pages/guest/StudentRegistration.vue'

const routes = [
  {
    path: '/',
    name: 'guest-home',
    component: GuestHome,
  },
  {
    path: '/public/documents',
    name: 'public-documents',
    component: PublicDocuments,
  },
  {
    path: '/public/documents/:id',
    name: 'public-document-details',
    component: PublicDocumentDetails,
  },
  {
    path: '/login',
    name: 'demo-login',
    component: DemoLogin,
  },
  {
    path: '/register',
    name: 'student-registration',
    component: StudentRegistration,
  },
  {
    path: '/student/dashboard',
    name: 'student-dashboard',
    component: StudentDashboard,
  },
  {
    path: '/student/classes',
    name: 'student-classes',
    component: MyClasses,
    props: { role: 'student' },
  },
  {
    path: '/student/classes/:classId',
    name: 'student-class-documents',
    component: ClassDocuments,
  },
  {
    path: '/student/upload',
    name: 'student-upload',
    component: UploadDocument,
    props: { role: 'student' },
  },
  {
    path: '/student/documents',
    name: 'student-documents',
    component: DocumentsPage,
    props: { role: 'student' },
  },
  {
    path: '/student/profile',
    name: 'student-profile',
    component: ProfileSettings,
    props: { role: 'student' },
  },
  {
    path: '/teacher/dashboard',
    name: 'teacher-dashboard',
    component: TeacherDashboard,
  },
  {
    path: '/teacher/classes',
    name: 'teacher-classes',
    component: MyClasses,
    props: { role: 'teacher' },
  },
  {
    path: '/teacher/class-management',
    name: 'teacher-class-management',
    component: ClassManagement,
  },
  {
    path: '/teacher/classes/:classId',
    name: 'teacher-class-details',
    component: ClassDocuments,
    props: { role: 'teacher' },
  },
  {
    path: '/teacher/upload',
    name: 'teacher-upload',
    component: UploadDocument,
    props: { role: 'teacher' },
  },
  {
    path: '/teacher/approvals',
    name: 'teacher-approvals',
    component: AssignmentApproval,
  },
  {
    path: '/teacher/assignments',
    name: 'teacher-assignments',
    component: AssignmentManagement,
  },
  {
    path: '/teacher/documents',
    name: 'teacher-documents',
    component: DocumentsPage,
    props: { role: 'teacher' },
  },
  {
    path: '/teacher/profile',
    name: 'teacher-profile',
    component: ProfileSettings,
    props: { role: 'teacher' },
  },
  {
    path: '/admin/dashboard',
    name: 'admin-dashboard',
    component: AdminDashboard,
  },
  {
    path: '/admin/users',
    name: 'admin-users',
    component: UserManagement,
  },
  {
    path: '/admin/academic',
    name: 'admin-academic',
    component: AcademicManagement,
  },
  {
    path: '/admin/documents',
    name: 'admin-documents',
    component: DocumentManagement,
  },
  {
    path: '/admin/profile',
    name: 'admin-profile',
    component: ProfileSettings,
    props: { role: 'admin' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundPage,
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
