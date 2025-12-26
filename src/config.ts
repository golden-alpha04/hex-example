import dotenv from "dotenv";
dotenv.config();

export const coeff = {
  a: Number(process.env.COE_A || 0),
  b: Number(process.env.COE_B || 0),
  c: Number(process.env.COE_C || 0),
  d: Number(process.env.COE_D || 0),
};
