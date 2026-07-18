// /api/user/:id - get

import dbConfig from "@/configurations/db.config";
import { NextResponse } from "next/server";

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1-555-1001",
    age: 28,
    city: "New York",
    country: "USA",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "+1-555-1002",
    age: 32,
    city: "Los Angeles",
    country: "USA",
  },
  {
    id: 3,
    name: "Michael Johnson",
    email: "michael.johnson@example.com",
    phone: "+1-555-1003",
    age: 25,
    city: "Chicago",
    country: "USA",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1-555-1004",
    age: 30,
    city: "Houston",
    country: "USA",
  },
  {
    id: 5,
    name: "William Brown",
    email: "william.brown@example.com",
    phone: "+1-555-1005",
    age: 35,
    city: "Phoenix",
    country: "USA",
  },
  {
    id: 6,
    name: "Olivia Wilson",
    email: "olivia.wilson@example.com",
    phone: "+1-555-1006",
    age: 27,
    city: "Philadelphia",
    country: "USA",
  },
  {
    id: 7,
    name: "James Taylor",
    email: "james.taylor@example.com",
    phone: "+1-555-1007",
    age: 31,
    city: "San Antonio",
    country: "USA",
  },
  {
    id: 8,
    name: "Sophia Anderson",
    email: "sophia.anderson@example.com",
    phone: "+1-555-1008",
    age: 24,
    city: "San Diego",
    country: "USA",
  },
  {
    id: 9,
    name: "Daniel Martinez",
    email: "daniel.martinez@example.com",
    phone: "+1-555-1009",
    age: 29,
    city: "Dallas",
    country: "USA",
  },
  {
    id: 10,
    name: "Ava Thomas",
    email: "ava.thomas@example.com",
    phone: "+1-555-1010",
    age: 26,
    city: "San Jose",
    country: "USA",
  },
];

export async function GET(request, { params }) {
  const { id } = await params;
  const elementFind = users.find((item) => item.id === Number(id));
  return NextResponse.json({ message: "Helloo!!", element: elementFind });
}

export async function DELETE(request, { params }) {
  await dbConfig();
  const { id } = await params;
  const findElemIndex = users.findIndex((item) => item.id == id);
  users.splice(findElemIndex, 1);
  return NextResponse.json({ success: true, users: users });
}
