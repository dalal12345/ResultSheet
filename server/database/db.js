import mysql from "mysql2";
export const connection = mysql.createConnection({
  host: "localhost",
  user: "ahmedtrooper",
  database: "result_sheet",
  password: "1234abcd",
});
