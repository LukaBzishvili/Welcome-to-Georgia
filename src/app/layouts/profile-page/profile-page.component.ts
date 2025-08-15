import {
  AfterViewInit,
  Component,
  ElementRef,
  input,
  OnInit,
  ViewChild,
  viewChild,
} from '@angular/core';
import { UserService } from '../../services/user-service/user.service';
import { User } from 'firebase/auth';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'firebase/storage';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent implements OnInit, AfterViewInit {
  constructor(private userService: UserService) {}

  @ViewChild('nameInput') nameInput!: ElementRef;
  @ViewChild('emailInput') emailInput!: ElementRef;
  @ViewChild('phoneInput') phoneInput!: ElementRef;
  @ViewChild('profileInput') profileInput!: ElementRef;
  @ViewChild('imageInput') imageInput!: ElementRef;

  user1: User | null = null;
  imageURL: string = '';
  selectedFile?: File;

  ngAfterViewInit(): void {}

  showImage() {
    const inputEl = this.imageInput.nativeElement as HTMLInputElement;
    if (inputEl.files && inputEl.files[0]) {
      this.selectedFile = inputEl.files[0];

      const reader = new FileReader();
      reader.onload = () => {
        this.imageURL = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  ngOnInit(): void {
    this.userService.getData().then((user) => {
      if (user) {
        this.user1 = user;
        console.log('User:', user);
        // console.log('UID:', user.uid);
        // console.log('Email:', user.email);
        // console.log('Display Name:', user.displayName);
      } else {
        console.log('No user logged in');
      }
    });
  }

  async updateCredentials() {
    if (!this.user1) {
      console.error('No user logged in!');
      return;
    }

    let photoBase64 = this.user1.photoURL || '';

    if (this.selectedFile) {
      photoBase64 = await this.fileToBase64(this.selectedFile);
    }
    try {
      await this.userService.updateUser(
        this.user1,
        this.emailInput.nativeElement.value,
        this.phoneInput.nativeElement.value,
        this.nameInput.nativeElement.value,
        photoBase64
      );
    } catch (error) {
      console.error('Failed to update user: ' + error);
    }
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  }
}
