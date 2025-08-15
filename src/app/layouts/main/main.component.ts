import { Component, OnInit } from '@angular/core';
import { MainHeroComponent } from '../../components/main-hero/main-hero.component';
import { MainAboutComponent } from '../../components/main-about/main-about.component';
import { MainServicesComponent } from '../../components/main-services/main-services.component';
import { UserService } from '../../services/user-service/user.service';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [
    MainHeroComponent,
    MainAboutComponent,
    MainAboutComponent,
    MainServicesComponent,
    MainServicesComponent,
  ],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent {}
