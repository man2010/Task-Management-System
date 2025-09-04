import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { AdminDashboardComponent } from './components/admin/admin-dashboard/admin-dashboard.component';
import { EmployeeDashboardComponent } from './components/employee/employee-dashboard/employee-dashboard.component';
import { PostTaskComponent } from './components/admin/post-task/post-task.component';
import { UpdateTaskComponent } from './components/admin/update-task/update-task.component';
import { ViewTaskDetailsComponent } from './components/admin/view-task-details/view-task-details.component';
import { ViewTasksDetailsComponent } from './components/employee/view-tasks-details/view-tasks-details.component';

export const routes: Routes = [
  //{ path: '', component: AppComponent, pathMatch: 'full' }, // Route par défaut charge AppComponent
  { path: 'login', component: LoginComponent},
  { path: 'signup', component: SignupComponent},
  //{ path: '**', redirectTo: '', pathMatch: 'full' } // Redirige les routes inconnues vers la racine
  { path: 'admin/dashboard', component: AdminDashboardComponent},
  { path: 'employee/dashboard', component: EmployeeDashboardComponent},
  { path: 'admin/task', component: PostTaskComponent},

  { path: 'admin/task/:id/edit', component: UpdateTaskComponent},

  { path: 'admin/task-details/:id', component: ViewTaskDetailsComponent},

  { path: 'employee/task-details/:id', component: ViewTasksDetailsComponent}
];
