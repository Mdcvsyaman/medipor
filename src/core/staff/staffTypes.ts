export type Staff = {
  id: string;
  name: string;
  role: string;
  createdAt: string;
};

export type CreateStaffInput = {
  name: string;
  role: string;
};
