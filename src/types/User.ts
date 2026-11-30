export type UserType =  {
    _id: string
    fullName: string
    email: string
    phone: string
    status: string
    role: "User" | "Admin" | "SuperAdmin"
    avatar: any
    createdAt: string
    updatedAt: string
}
