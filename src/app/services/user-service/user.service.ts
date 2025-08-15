import { Injectable } from '@angular/core';
import {
  getAuth,
  onAuthStateChanged,
  updateEmail,
  updateProfile,
  User,
} from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

@Injectable({ providedIn: 'root' })
export class UserService {
  // private db = getFirestore(getApp());
  auth = getAuth();

  public async getData() {
    return new Promise<User | null>((resolve) => {
      const auth = getAuth();
      onAuthStateChanged(auth, (user) => {
        resolve(user);
      });
    });
  }

  emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  public async updateUser(
    currentUser: User,
    newEmail: string,
    newPhone: string,
    newName: string,
    newPicture: string
  ): Promise<void> {
    try {
      if (currentUser.email !== newEmail && this.emailRegex.test(newEmail)) {
        await updateEmail(currentUser, newEmail);
        console.log('Email updated!');
      }

      if (currentUser.phoneNumber !== newPhone && newPhone !== '') {
        console.warn('Phone number update requires special handling.');
      }

      if (
        (currentUser.displayName !== newName && newName !== '') ||
        (currentUser.photoURL !== newPicture && newPicture !== '')
      ) {
        await updateProfile(currentUser, {
          displayName: newName,
          photoURL: newPicture,
        });
        console.log('Profile updated!');
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  }
}
