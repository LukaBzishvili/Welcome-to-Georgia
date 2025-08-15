import { isPlatformBrowser, NgIf } from '@angular/common';
import {
  Component,
  HostListener,
  Inject,
  OnInit,
  PLATFORM_ID,
} from '@angular/core';
import { Router } from '@angular/router';

// Import Firebase auth functions
import { getAuth, onAuthStateChanged, signOut, User } from 'firebase/auth';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  isOpened: boolean | undefined = false;
  isScrolled: boolean | undefined = false;
  isLogged: boolean | undefined = false;
  currentUser: User | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router
  ) {}

  changeMobileState() {
    this.isOpened = !this.isOpened;
  }

  logOut() {
    if (isPlatformBrowser(this.platformId)) {
      const auth = getAuth();
      signOut(auth).then(() => {
        this.router.navigate(['/sign-in']);
      });
    }
  }

  navigate(link: string) {
    this.router.navigate([link]);
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const auth = getAuth();

      onAuthStateChanged(auth, (user) => {
        if (user) {
          this.isLogged = true;
          this.currentUser = user;
          console.log(user);
        } else {
          this.isLogged = false;
          this.currentUser = null;
        }
      });
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }
}
