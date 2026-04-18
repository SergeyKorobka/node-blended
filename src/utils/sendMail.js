import nodemailer from 'nodemailer';
import hbs from 'nodemailer-express-handlebars';
import path from 'node:path';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

transporter.use(
  'compile',
  hbs({
    viewEngine: {
      defaultLayout: false,
    },
    viewPath: path.resolve('src/templates'),
    extName: '.hbs',
  }),
);

export const sendEmail = async (options) => {
  return await transporter.sendMail(options);
};
