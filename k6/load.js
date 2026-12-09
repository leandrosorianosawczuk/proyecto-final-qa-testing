import http from "k6/http";
import { check, sleep } from "k6";
import { Rate, Trend } from "k6/metrics";

const getDuration = new Trend("get_duration");
const bookingDuration = new Trend("booking_duration");
const transportFailure = new Rate("transport_failure");
export const options = {
  stages: [
    { duration: "1m", target: 5 },
    { duration: "4m", target: 20 },
    { duration: "1m", target: 0 }
  ],
  thresholds: {
    transport_failure: ["rate<0.01"],
    get_duration: ["p(95)<800"],
    booking_duration: ["p(95)<1500"],
    checks: ["rate>=0.99"]
  }
};

const gateway = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const rooms = http.get(`${gateway}/api/inventory/rooms`);
  getDuration.add(rooms.timings.duration);
  check(rooms, { "load rooms 200": r => r.status === 200 });

  const roomId = __ITER % 2 === 0 ? "R101" : "R102";
  const booking = http.post(`${gateway}/api/bookings/bookings`, JSON.stringify({
    customerName: `Load Sintetico ${__VU}-${__ITER}`,
    roomId,
    nights: 1
  }), {
    headers: { "content-type": "application/json" },
    expectedStatuses: [201, 409]
  });
  bookingDuration.add(booking.timings.duration);
  transportFailure.add(booking.status === 0 || booking.status >= 500);
  check(booking, {
    "load booking accepted or conflict": r => r.status === 201 || r.status === 409
  });
  sleep(1);
}
