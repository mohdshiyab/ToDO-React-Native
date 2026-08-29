export enum Priority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export enum Category {
  WORK = "WORK",
  PERSONAL = "PERSONAL",
  STUDY = "STUDY",
  SHOPPING = "SHOPPING",
  HEALTH = "HEALTH",
  OTHER = "OTHER",
}

export interface JwtPayload {
  userId: string;
}

// Augment Express's Request type so controllers get a typed, authenticated user id.
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}
