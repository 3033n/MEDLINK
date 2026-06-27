import dotenv from "dotenv";
import connectDatabase from "../config/db.js";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Session from "../models/Session.js";
import Course from "../models/Course.js";
import Attendance from "../models/Attendance.js";
import Message from "../models/Message.js";
import Notification from "../models/Notification.js";
import Classroom from "../models/Classroom.js";
import Payment from "../models/Payment.js";
import Professor from "../models/Professor.js";
import Parent from "../models/Parent.js";

dotenv.config();

async function seed() {
  await connectDatabase();

  await Promise.all([
    User.deleteMany({}),
    Student.deleteMany({}),
    Session.deleteMany({}),
    Course.deleteMany({}),
    Attendance.deleteMany({}),
    Message.deleteMany({}),
    Notification.deleteMany({}),
    Classroom.deleteMany({}),
    Payment.deleteMany({}),
    Professor.deleteMany({}),
    Parent.deleteMany({}),
  ]);

  const admin = await User.create({
    fullName: "Admin Platform",
    email: "admin@ecours.ma",
    password: "123456",
    role: "admin",
    phone: "+212600000001",
    address: "Casablanca",
  });

  const professor = await User.create({
    fullName: "Pr. Salma Idrissi",
    email: "prof@ecours.ma",
    password: "123456",
    role: "professor",
    phone: "+212600000002",
    address: "Casablanca",
    subjects: ["Math", "Physics"],
  });

  const professor2 = await User.create({
    fullName: "Pr. Nabil Tazi",
    email: "nabil@ecours.ma",
    password: "123456",
    role: "professor",
    phone: "+212600000003",
    address: "Casablanca",
    subjects: ["French", "English"],
  });

  // create professor profiles
  const professorProfile = await Professor.create({
    user: professor._id,
    subjects: professor.subjects,
    bio: "Experienced Math and Physics teacher",
    qualifications: ["MSc Mathematics"],
    hireDate: new Date(),
  });

  const professorProfile2 = await Professor.create({
    user: professor2._id,
    subjects: professor2.subjects,
    bio: "Language teacher with focus on communication",
    qualifications: ["MA Linguistics"],
    hireDate: new Date(),
  });

  const parent = await User.create({
    fullName: "Youssef Benali",
    email: "parent@ecours.ma",
    password: "123456",
    role: "parent",
    phone: "+212600000004",
    address: "Ain Sebaa",
  });

  const parent2 = await User.create({
    fullName: "Meryem El Alami",
    email: "meryem.parent@ecours.ma",
    password: "123456",
    role: "parent",
    phone: "+212600000005",
    address: "Maarif",
  });

  const studentUser = await User.create({
    fullName: "Aya Benali",
    email: "student@ecours.ma",
    password: "123456",
    role: "student",
  });

  const classA = await Classroom.create({
    name: "3AC-A",
    level: "College",
    shift: "evening",
    capacity: 20,
    subjectFocus: ["Math", "Physics"],
    assignedProfessor: professor._id,
  });

  const classB = await Classroom.create({
    name: "TC-Langues",
    level: "Lycée",
    shift: "weekend",
    capacity: 18,
    subjectFocus: ["French", "English"],
    assignedProfessor: professor2._id,
  });

  const student = await Student.create({
    fullName: "Aya Benali",
    className: classA.name,
    classRef: classA._id,
    schoolLevel: "College",
    dateOfBirth: new Date("2011-02-10"),
    emergencyContact: "+212611111111",
    parent: parent._id,
    linkedStudentUser: studentUser._id,
    paymentStatus: "paid",
    attendanceRate: 92,
    averageScore: 11.5,
    grades: [
      { subject: "Math", score: 9, coefficient: 1, professor: professor._id },
      {
        subject: "Physics",
        score: 12,
        coefficient: 1,
        professor: professor._id,
      },
      {
        subject: "French",
        score: 13.5,
        coefficient: 1,
        professor: professor2._id,
      },
    ],
  });

  const student2 = await Student.create({
    fullName: "Sami El Alami",
    className: classB.name,
    classRef: classB._id,
    schoolLevel: "Lycée",
    dateOfBirth: new Date("2009-11-02"),
    emergencyContact: "+212622222222",
    parent: parent2._id,
    paymentStatus: "unpaid",
    attendanceRate: 84,
    averageScore: 9.6,
    grades: [
      {
        subject: "French",
        score: 10,
        coefficient: 1,
        professor: professor2._id,
      },
      {
        subject: "English",
        score: 9.2,
        coefficient: 1,
        professor: professor2._id,
      },
    ],
  });

  parent.linkedStudents = [student._id];
  parent2.linkedStudents = [student2._id];
  await parent.save();
  await parent2.save();

  // create parent profiles and link to students
  const parentProfile = await Parent.create({
    user: parent._id,
    relation: "father",
    children: [student._id],
    occupation: "Engineer",
  });

  const parentProfile2 = await Parent.create({
    user: parent2._id,
    relation: "mother",
    children: [student2._id],
    occupation: "Teacher",
  });

  // link student documents to parent profiles
  // parent profiles created; student documents are not modified to preserve schema

  const monday = new Date();
  monday.setHours(18, 0, 0, 0);

  const wednesday = new Date();
  wednesday.setDate(wednesday.getDate() + 2);
  wednesday.setHours(19, 0, 0, 0);

  const saturday = new Date();
  saturday.setDate(saturday.getDate() + 4);
  saturday.setHours(10, 0, 0, 0);

  const session1 = await Session.create({
    title: "Math Support",
    className: classA.name,
    subject: "Math",
    professor: professor._id,
    startTime: monday,
    endTime: new Date(monday.getTime() + 90 * 60000),
    room: "Room 4",
  });

  await Session.create({
    title: "Physics Practice",
    className: classA.name,
    subject: "Physics",
    professor: professor._id,
    startTime: wednesday,
    endTime: new Date(wednesday.getTime() + 90 * 60000),
    room: "Lab 1",
  });

  await Session.create({
    title: "English Lab",
    className: classB.name,
    subject: "English",
    professor: professor2._id,
    startTime: saturday,
    endTime: new Date(saturday.getTime() + 120 * 60000),
    room: "Room 7",
  });

  await Course.create({
    title: "Fractions Revision",
    subject: "Math",
    className: classA.name,
    description: "PDF summary for week 1.",
    professor: professor._id,
    materialType: "pdf",
    materialUrl: "https://example.com/fractions.pdf",
  });

  await Course.create({
    title: "English Grammar Toolkit",
    subject: "English",
    className: classB.name,
    description: "External revision video.",
    professor: professor2._id,
    materialType: "link",
    materialUrl: "https://example.com/english-toolkit",
  });

  await Attendance.create({
    student: student._id,
    sessionId: session1._id,
    status: "present",
    markedBy: professor._id,
  });

  await Message.create({
    student: student._id,
    parent: parent._id,
    professor: professor._id,
    sender: parent._id,
    content:
      "Bonjour professeur, est-ce que Aya doit revoir le dernier exercice ?",
    readBy: [parent._id],
  });

  await Notification.create({
    recipient: parent._id,
    student: student._id,
    type: "system",
    title: "Welcome",
    body: "Your child account has been linked successfully.",
  });

  await Notification.create({
    recipient: parent2._id,
    student: student2._id,
    type: "suggestion",
    title: "Extra support suggested",
    body: "Sami may benefit from an extra tutoring track this month.",
  });

  await Payment.create({
    student: student._id,
    parent: parent._id,
    amount: 750,
    periodLabel: "May 2026",
    dueDate: new Date("2026-05-10"),
    status: "paid",
    method: "bank-transfer",
  });

  await Payment.create({
    student: student2._id,
    parent: parent2._id,
    amount: 850,
    periodLabel: "May 2026",
    dueDate: new Date("2026-05-08"),
    status: "unpaid",
    method: "cash",
  });

  console.log("Seed completed");
  console.log({
    admin: "admin@ecours.ma / 123456",
    professor: "prof@ecours.ma / 123456",
    parent: "parent@ecours.ma / 123456",
    student: "student@ecours.ma / 123456",
  });
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
