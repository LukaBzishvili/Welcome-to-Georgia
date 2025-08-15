export interface FirebaseUserMetadata {
  createdAt: string;
  lastLoginAt: string;
  lastSignInTime: string;
  creationTime: string;
}

export interface FirebaseProviderData {
  uid?: string;
  displayName?: string | null;
  email?: string | null;
  phoneNumber?: string | null;
  photoURL?: string | null;
  providerId: string;
}

export interface FirebaseReloadUserInfo {
  localId: string;
  email: string;
  passwordHash?: string;
  emailVerified: boolean;
  passwordUpdatedAt?: number;
  providerUserInfo?: any[];
}

export interface FirebaseStsTokenManager {
  refreshToken: string;
  accessToken: string;
  expirationTime: number;
}

export interface UserInfo {
  accessToken: string;
  auth: any;
  displayName: string | null;
  email: string;
  emailVerified: boolean;
  isAnonymous: boolean;
  metadata: FirebaseUserMetadata;
  phoneNumber: string | null;
  photoURL: string | null;
  proactiveRefresh: any;
  providerData: FirebaseProviderData[];
  providerId: string;
  reloadListener: any;
  reloadUserInfo: FirebaseReloadUserInfo;
  stsTokenManager: FirebaseStsTokenManager;
  tenantId: string | null;
  uid: string;
}
