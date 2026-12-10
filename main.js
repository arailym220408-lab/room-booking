import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { createBooking } from "./services/bookingService.js";

function showResult(title, expected, actual) {
  console.log(`\n${title}`);
  console.log("Күтілетін нәтиже:", expected);
  console.log("Нақты нәтиже:", actual);
}

console.log("=== ROOM BOOKING ЖҮЙЕСІ ===");

const foundRooms = searchRooms(rooms, "301");
showResult(
  "1. «301» бойынша іздеу",
  "№301 аудиториясы",
  foundRooms.map(room => `№${room.name}`).join(", ") || "Табылмады"
);

const suitableRooms = filterByCapacity(rooms, 30);
showResult(
  "2. Сыйымдылығы 30-дан кем емес аудиториялар",
  "№301 және №502 аудиториялары",
  suitableRooms.map(room => `№${room.name}`).join(", ") || "Табылмады"
);

const scenarios = [
  {
    title: "3. №301, 09:30–10:30, сол күн",
    expected: "Бас тарту: уақыт аралықтары қабаттасады",
    candidate: { id: 2, roomId: 1, studentName: "Student 1", date: "2026-12-10", startTime: "09:30", endTime: "10:30" }
  },
  {
    title: "4. №301, 11:30–12:00, сол күн",
    expected: "Сәтті: жаңа брондау жасалды",
    candidate: { id: 3, roomId: 1, studentName: "Student 2", date: "2026-12-10", startTime: "11:30", endTime: "12:00" }
  },
  {
    title: "5. №405, 10:00–11:30, сол күн",
    expected: "Сәтті: басқа аудитория",
    candidate: { id: 4, roomId: 2, studentName: "Student 3", date: "2026-12-10", startTime: "10:00", endTime: "11:30" }
  },
  {
    title: "6. №301, 11:00–10:00, сол күн",
    expected: "Бас тарту: уақыт аралығы дұрыс емес",
    candidate: { id: 5, roomId: 1, studentName: "Student 4", date: "2026-12-10", startTime: "11:00", endTime: "10:00" }
  },
  {
    title: "7. №999 аудиториясы",
    expected: "Бас тарту: аудитория табылмады",
    candidate: { id: 6, roomId: 999, studentName: "Student 5", date: "2026-12-10", startTime: "12:00", endTime: "13:00" }
  }
];

for (const scenario of scenarios) {
  const result = createBooking(rooms, bookings, scenario.candidate);
  const actual = result.success
    ? "Сәтті: жаңа брондау жасалды"
    : `Бас тарту: ${result.error}`;

  showResult(scenario.title, scenario.expected, actual);
}

console.log("\nЕскерту: әр сценарий бастапқы bookings массивімен жеке тексерілді.");
