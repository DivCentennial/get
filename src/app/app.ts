import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { EmployeeList } from "./employee-list/employee-list";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule, EmployeeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('get');
}
