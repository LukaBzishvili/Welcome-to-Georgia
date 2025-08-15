import { Component, ElementRef, ViewChild } from '@angular/core';
import { AuthService } from '../../services/auth-service/auth.service';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [NgIf],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss',
})
export class SignInComponent {
  constructor(private authService: AuthService, private router: Router) {}

  @ViewChild('emailInput') emailInput!: ElementRef;
  @ViewChild('passwordInput') passwordInput!: ElementRef;

  inputFocus = {
    email: false,
    password: false,
  };
  forgotPassOpen: boolean | undefined = false;
  registerFormOpen: boolean | undefined = false;

  changeFormState() {
    this.registerFormOpen = !this.registerFormOpen;
  }

  resetPassword() {
    const auth = getAuth();
    sendPasswordResetEmail(auth, this.emailInput.nativeElement.value)
      .then(() => {
        console.log('Password Reset sent to Email.');
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode + ' Message: ' + errorMessage);
      });
  }

  setForgotPass() {
    this.forgotPassOpen = !this.forgotPassOpen;
  }

  loginUser() {
    this.authService
      .login(
        this.emailInput.nativeElement.value,
        this.passwordInput.nativeElement.value
      )
      .then((userCredential) => {
        console.log('User Logged In : ' + userCredential);
        // localStorage.setItem('user_token', userCredential.user.)
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/']);
      })
      .catch((error) => console.log('Error: ' + error.message));
  }

  registerUser() {
    this.authService
      .register(
        this.emailInput.nativeElement.value,
        this.passwordInput.nativeElement.value
      )
      .then((userCredential) => {
        console.log('User Registered: ' + userCredential.user);
        localStorage.setItem('isLoggedIn', 'true');

        this.router.navigate(['/']);
      })
      .catch((error) => console.log('Error: ' + error.message));
  }

  googleSignIn() {
    this.authService
      .loginWithGoogle()
      .then((result) => {
        console.log('Google login success: ', result.user);
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/']);
      })
      .catch((error) => console.error('Google login error: ', error.message));
  }

  facebookSignIn() {
    this.authService
      .loginWithFacebook()
      .then((result) => {
        console.log('Facebook login success: ', result.user);
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/']);
      })
      .catch((error) => console.error('Facebook login error: ', error.message));
  }

  appleSignIn() {
    this.authService
      .loginWithApple()
      .then((result) => {
        console.log('Apple login success: ', result.user);
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/']);
      })
      .catch((error) => console.error('Apple login error: ', error.message));
  }

  onFocus(field: 'email' | 'password', event: FocusEvent) {
    this.inputFocus[field] = true;
    // console.log((event.target as HTMLInputElement).value);
  }

  onBlur(field: 'email' | 'password', event: FocusEvent) {
    if ((event.target as HTMLInputElement).value === '') {
      this.inputFocus[field] = false;
    } else {
      this.inputFocus[field] = true;
    }
  }
}
