export interface IuserNetwork {
  image: string;
  name: string;
  jobTitle: string;
  isClicked?: boolean;
  alertMessage?: string;
  alertType?: 'success' | 'danger' | 'info' | 'warning';
}
