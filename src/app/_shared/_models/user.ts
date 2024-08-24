import { Company } from './company';

export interface User {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  token: string;
  photoUrl: string;
  nationalOrIqamaID: string;
  city: string;
  country: string;
  roles: string[];
  accountType: string;
  isActive: boolean;
  lastActive: string;
  islogedinasCompany: boolean;
  chosenCompany: Company;
  companies: Company[];
}
