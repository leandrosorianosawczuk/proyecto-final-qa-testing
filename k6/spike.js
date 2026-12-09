import http from "k6/http";
import { check, sleep } from "k6";
import { Trend } from "k6/metrics";

const getDuration = new Trend("get_duration");
const bookingDuration = new Trend("booking_duration");
export const options = {
  stages: [
    { duration: "30s", target: 5 },
    { duration: "1m", target: 40 },
    { duration: "1m", target: 40 },
    { duration: "30s", target: 0 }
  ],
  thresholds: {
    get_duration: ["p(95)<1500"],
    booking_duration: ["p(95)<3000"],
    checks: ["rate>=0.95"]
  }
};

const gateway = __ENV.BASE_URL || "http://localhost:3000";

export default function () {
  const rooms = http.get(`${gateway}/api/inventory/rooms`);
  getDuration.add(rooms.timings.duration);
  check(rooms, { "spike rooms 200": r => r.status === 200 });

  const booking = http.post(`${gateway}/api/bookings/bookings`, JSON.stringify({
    customerName: `Spike Sintetico ${__VU}-${__ITER}`,
    roomId: "R103",
    nights: 1
  }), {
    headers: { "content-type": "application/json" },
    expectedStatuses: [409]
  });
  bookingDuration.add(booking.timings.duration);
  check(booking, { "spike unavailable handled": r => r.status === 409 });
  sleep(0.5);
}
