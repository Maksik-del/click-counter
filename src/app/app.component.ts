import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './server/api.service';
import { ClickService } from './server/click.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(
    private ApiService: ApiService,
    private ClickService: ClickService
  ) {}

  NUMBER = 0;

  ngOnInit() {
    this.ApiService.loadNumber().subscribe((data) => {
      this.NUMBER = data.click;
    });
  }

  getting() {
    this.ClickService.ncrement().subscribe((data) => {
      this.NUMBER = data.click;
    });
  }
}
