import { createTabel } from "../model/tabel.js";

export const createSiteTable = async () => {
  try {
    await createTabel();
    console.log("Table create successfuly");
  } catch (error) {
    console.error("Error create table", error);
  }
};
