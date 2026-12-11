export const databaseId = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID;

export const modules = {
  students:   { title: "Students",   singular: "student",    tableId: process.env.NEXT_PUBLIC_APPWRITE_STUDENTS_TABLE_ID,   fields: ["fullName", "email", "phone", "gender", "grade", "guardianName", "guardianPhone"] },
  teachers:   { title: "Teachers",   singular: "teacher",    tableId: process.env.NEXT_PUBLIC_APPWRITE_TEACHERS_TABLE_ID,   fields: ["fullName", "email", "phone", "subject", "salary"] },
  attendance: { title: "Attendance", singular: "attendance", tableId: process.env.NEXT_PUBLIC_APPWRITE_ATTENDANCE_TABLE_ID, fields: ["studentId", "attendanceDate", "status", "note"] },
  grades:     { title: "Grades",     singular: "grade",      tableId: process.env.NEXT_PUBLIC_APPWRITE_GRADES_TABLE_ID,     fields: ["studentId", "subject", "score", "term"] },
  payments:   { title: "Payments",   singular: "payment",    tableId: process.env.NEXT_PUBLIC_APPWRITE_PAYMENTS_TABLE_ID,   fields: ["studentId", "amount", "paymentDate", "status", "note"] },
};

export const initialRows = { students: [], teachers: [], attendance: [], grades: [], payments: [] };

export const blank = (name) => Object.fromEntries(modules[name].fields.map((field) => [field, ""]));

export const label = (name) => name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());