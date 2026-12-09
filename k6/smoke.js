import http from "k6/http";
import { check, sleep } from "k6";
import { Trend } from "k6/metrics";

const getDuration = new Trend("get_duration");
const bookingDuration = new Trend("booking_duration");
export const options = {
  vus: 1,
  duration: "1m",
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<800"],
    get_duration: ["p(95)<800"],
    booking_duration: ["p(95)<1500"],
    checks: ["rate>=0.99"]
  }
};

const gateway = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const rooms = http.get(`${gateway}/api/inventory/rooms`);
  getDuration.add(rooms.timings.duration);
  check(rooms, { "smoke rooms 200": r => r.status === 200 });

  if (__ITER === 0) {
    const payload = JSON.stringify({
      customerName: "Smoke Sintetico",
      roomId: "R101",
      nights: 1
    });
    const booking = http.post(`${gateway}/api/bookings/bookings`, payload, {
      headers: { "content-type": "application/json" }
    });
    bookingDuration.add(booking.timings.duration);
    check(booking, { "smoke booking 201": r => r.status === 201 });
  } else {
    const availability = http.get(`${gateway}/api/inventory/rooms/R101/availability`);
    getDuration.add(availability.timings.duration);
    check(availability, { "smoke availability 200": r => r.status === 200 });
  }
  sleep(1);
}
