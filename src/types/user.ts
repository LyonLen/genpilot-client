export type UserType = {
  avatar: string | null;
  username: string;
  realName?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  perms: string[];
  projRoles: Record<string, string[]>;
  token: string;
  zones: string[];
};

