import { Company } from "./company"
import { Photo } from "./photo"

export interface UserModel {
    id: number
    username: string
    firstName: string
    lastName: string
    email: string
    phoneNumber: string
    nationalOrIqamaID: string
    dateOfBirth: Date
    photoUrl: string
    age: number
    created: string
    lastActive: string
    gender: string
    city: string
    country: string
    photos: Photo[]
    companies: Company[]
    roles: string[]
    accountType: string
    isActive: boolean
}


export interface RegisterUserModel {
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    dateOfBirth: Date;
    city: string;
    country: string;
    password: string;
    companyId?: number;
}
