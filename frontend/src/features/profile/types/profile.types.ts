export interface ProfileDetails {
  phone: string;
  birthDate: string;
  gender: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  emergencyName: string;
  emergencyPhone: string;
  specialty: string;
  registration: string;
  department: string;
}
export const emptyProfile: ProfileDetails = {
  phone: '',
  birthDate: '',
  gender: '',
  address: '',
  city: '',
  postcode: '',
  country: 'United Kingdom',
  emergencyName: '',
  emergencyPhone: '',
  specialty: '',
  registration: '',
  department: '',
};
