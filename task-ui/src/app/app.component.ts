import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { StorageService } from './services/storage/storage.service';

@Component({
  selector: 'app-root',
  imports: [RouterModule , RouterOutlet, MatToolbarModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'task-ui';

  isEmployeeLoggedIn: boolean = StorageService.isEmployeeLoggedIn();

  isAdminLoggedIn: boolean = StorageService.isAdminLoggedIn();

  constructor(private router: Router) { }

  ngOnInit() {
    this.router.events.subscribe((event) => {
      this.isEmployeeLoggedIn = StorageService.isEmployeeLoggedIn();
      this.isAdminLoggedIn = StorageService.isAdminLoggedIn();
    });
  }

  logout() {
    StorageService.logout();
    this.router.navigateByUrl("/login");
  }
}
