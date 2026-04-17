import { model, Schema } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+$/,
    },
    password: {
      type: String,
      required: true,
      minLength: 8,
      trim: true,
    },

    avatar: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    // toJSON: {
    //   transform: function (doc, ret) {
    //     delete ret.password;
    //     return ret;
    //   },
    // },
  },
);

// userSchema.pre('save', function () {
//   if (!this.username) {
//     this.username = this.email;
//   }
// });

userSchema.pre('save', function () {
  this.avatar = 'https://ac.goit.global/fullstack/react/default-avatar.jpg';
});

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export const User = model('User', userSchema);
