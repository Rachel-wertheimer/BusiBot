import { userModel } from '../models/user.model';

export const userService = {
  me(userId: string) {
    return userModel.findById(userId);
  },
};
